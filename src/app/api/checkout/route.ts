import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { CartItem } from '@/lib/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!; 
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Credenciales de Etomin
const ETOMIN_EMAIL = process.env.ETOMIN_EMAIL;
const ETOMIN_PASSWORD = process.env.ETOMIN_PASSWORD;
const ETOMIN_API_URL = 'https://pagos.etomin.com/api/v1';

const resend = new Resend(process.env.RESEND_API_KEY);

// Paleta "Noche de Autor"
const bgDark = '#0a0a0a';
const textWhite = '#ffffff';
const textMuted = '#888888';
const accentRed = '#9b1c31'; // Rojo Granada

const formatPrice = (price: number) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 }).format(price);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { locale, contactInfo, billingInfo, orderNotes, cart, cardInfo, formattedTotal, manualFolioData } = body;

    if (!ETOMIN_EMAIL || !ETOMIN_PASSWORD) {
      throw new Error("Credenciales de Etomin no configuradas.");
    }

    const tempReferenceId = `RT-${Date.now()}`;
    const clientIp = req.headers.get('x-forwarded-for') || '127.0.0.1';

    // 1. AUTENTICACIÓN (ETOMIN)
    const authParams = new URLSearchParams();
    authParams.append('email', ETOMIN_EMAIL);
    authParams.append('password', ETOMIN_PASSWORD);

    const authRes = await fetch(`${ETOMIN_API_URL}/signin`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: authParams.toString()
    });

    const authData = await authRes.json();
    if (!authData.authToken) throw new Error("Credenciales de Etomin incorrectas.");
    const authToken = authData.authToken;

    // 2. TOKENIZACIÓN (ETOMIN)
    const [expMonth, expYear] = cardInfo.expiry.split('/');
    const tokenizerPayload = {
      cardData: {
        cardNumber: cardInfo.number.replace(/\s/g, ''),
        cardholderName: cardInfo.name,
        expirationMonth: expMonth.trim(),
        expirationYear: expYear.trim(),
      }
    };

    const tokenRes = await fetch(`${ETOMIN_API_URL}/card/tokenizer`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${authToken}`, 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(tokenizerPayload)
    });

    const tokenData = await tokenRes.json();
    if (!tokenData.cardNumberToken) throw new Error("Tarjeta rechazada o tokenización fallida.");
    const cardToken = tokenData.cardNumberToken;

    // 3. VENTA (ETOMIN)
    const etominItems = manualFolioData 
      ? [{ title: `Folio: ${manualFolioData.folio}`, amount: manualFolioData.amount, quantity: 1, id: manualFolioData.folio }]
      : cart.items.map((item: CartItem) => ({
          title: item.experience.title.substring(0, 50),
          amount: Number(item.pricePerPerson),
          quantity: Number(item.people),
          id: String(item.activityId),
    }));

    const finalAmountToCharge = manualFolioData ? manualFolioData.amount : cart.total;

    const salePayload = {
      amount: Number(finalAmountToCharge.toFixed(2)),
      currency: 484, 
      reference: tempReferenceId,
      customerInformation: {
        firstName: contactInfo.firstName,
        lastName: contactInfo.lastName || 'SD',
        middleName: '',
        email: contactInfo.email,
        phone1: contactInfo.phone,
        city: billingInfo.localidad || 'CDMX',
        address1: billingInfo.direccion || 'SD',
        postalCode: billingInfo.codigo_postal || '00000',
        state: billingInfo.estado || 'CDMX',
        country: 'MX',
        ip: clientIp 
      },
      cardData: { cardNumberToken: cardToken, cvv: cardInfo.cvv },
      items: etominItems,
      redirectUrl: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://rutae.com.mx'}` 
    };

    const saleRes = await fetch(`${ETOMIN_API_URL}/sale`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${authToken}`, 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(salePayload)
    });
    
    const saleData = await saleRes.json();

    if (saleData.status !== 'APPROVED' && saleData.status !== 'PENDING') {
      throw new Error(`Pago declinado: ${saleData.message || saleData.responseCode || 'Rechazado'}`);
    }

    // 4. GUARDAR EN BD
    const { data: customer } = await supabase.from('customers_rutae').upsert({ 
        first_name: contactInfo.firstName, last_name: contactInfo.lastName, email: contactInfo.email, phone: contactInfo.phone 
    }, { onConflict: 'email' }).select().single();

    const { data: booking } = await supabase.from('bookings_rutae').insert({
        customer_id: customer?.id, session_id: manualFolioData ? manualFolioData.folio : null, total_amount: finalAmountToCharge,
        payment_status: 'paid', transaction_id: saleData.transactionId || saleData.authorizationNumber || tempReferenceId,
        payment_provider: 'etomin', payment_date: new Date().toISOString(), pais: billingInfo.pais, direccion: billingInfo.direccion,
        localidad: billingInfo.localidad, estado: billingInfo.estado, codigo_postal: billingInfo.codigo_postal, order_notes: orderNotes || null 
    }).select().single();

    if (cart.items.length > 0 && booking) {
      const validBookingItems = cart.items.filter((item: CartItem) => item.activityId > 0).map((item: CartItem) => ({
          booking_id: booking.id, activity_id: item.activityId, scheduled_date: item.date, pax_qty: item.people,
          unit_price: item.pricePerPerson, custom_destination: item.experience.plan_type === 'PERSONALIZADA' ? item.experience.destination : null
      }));
      if (validBookingItems.length > 0) await supabase.from('booking_items_rutae').insert(validBookingItems);
    }
   
    // 5. CORREOS EDITORIALES
    const currentLocale = String(locale || 'es').toLowerCase();
    const isEnglish = currentLocale.startsWith('en');
    
    const subjectClient = isEnglish ? `Access Confirmed - RUTAE.` : `Acceso Confirmado - RUTAE.`;
    const confirmationTitle = isEnglish ? `BOOKING CONFIRMED` : `RESERVA CONFIRMADA`;
    const confirmationText = isEnglish 
      ? "Your payment was successfully processed. A member of our concierge team will reach out shortly to orchestrate the final details of your expedition." 
      : "Tu pago se procesó exitosamente. Nuestro equipo de curaduría se pondrá en contacto a la brevedad para afinar la logística de tu expedición.";
    
    const htmlClient = `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: auto; background-color: ${bgDark}; color: ${textWhite};">
        <div style="padding: 60px 40px; text-align: center; border-bottom: 1px solid #222;">
          <h1 style="margin: 0; font-size: 48px; font-weight: 900; letter-spacing: 4px;">RUTAE<span style="color: ${accentRed};">.</span></h1>
          <p style="color: ${textMuted}; font-size: 10px; font-weight: bold; text-transform: uppercase; letter-spacing: 5px; margin-top: 20px;">
            ${isEnglish ? 'Private Concierge' : 'Concierge Privado'}
          </p>
        </div>
        <div style="padding: 50px 40px;">
          <h2 style="margin-top: 0; font-size: 14px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; color: ${accentRed};">
            ${confirmationTitle}
          </h2>
          <p style="font-size: 24px; font-weight: bold; margin-bottom: 30px;">${isEnglish ? `Hello` : `Hola`} ${contactInfo.firstName},</p>
          <p style="font-size: 14px; line-height: 1.8; color: ${textMuted}; margin-bottom: 40px;">${confirmationText}</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 40px;">
            <tbody>
              ${!manualFolioData ? cart.items.map((item: CartItem) => `
                <tr style="border-bottom: 1px solid #222;">
                  <td style="padding: 20px 0;">
                    <p style="margin: 0; font-weight: bold; font-size: 16px;">${item.experience.title}</p>
                    <p style="margin: 8px 0 0; font-size: 11px; color: ${textMuted}; text-transform: uppercase; letter-spacing: 1px;">🗓 ${item.date} &nbsp;|&nbsp; 👤 ${item.people} PAX</p>
                  </td>
                  <td style="padding: 20px 0; text-align: right; font-weight: bold; font-size: 16px;">${formatPrice(item.totalPrice)}</td>
                </tr>
              `).join('') : `
                <tr style="border-bottom: 1px solid #222;">
                  <td style="padding: 20px 0;">
                    <p style="margin: 0; font-weight: bold; font-size: 16px;">${isEnglish ? "Private Curation" : "Curaduría Privada"}</p>
                    <p style="margin: 8px 0 0; font-size: 11px; color: ${textMuted}; text-transform: uppercase; letter-spacing: 1px;">Folio: ${manualFolioData.folio}</p>
                  </td>
                  <td style="padding: 20px 0; text-align: right; font-weight: bold; font-size: 16px;">${formatPrice(manualFolioData.amount)}</td>
                </tr>
              `}
            </tbody>
          </table>

          <div style="text-align: right; margin-bottom: 50px;">
            <span style="font-size: 10px; font-weight: bold; color: ${textMuted}; text-transform: uppercase; letter-spacing: 2px; display: block; margin-bottom: 10px;">
              ${isEnglish ? "Total Investment" : "Inversión Total"}
            </span>
            <span style="font-size: 40px; font-weight: 900; letter-spacing: -1px;">
              ${formattedTotal}
            </span>
          </div>

          <div style="background-color: #111; padding: 30px; border-left: 2px solid ${accentRed};">
            <h3 style="margin: 0 0 20px; font-size: 10px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; color: ${textMuted};">
              ${isEnglish ? "Billing Information" : "Datos de Facturación"}
            </h3>
            <p style="margin: 5px 0; font-size: 12px; color: #ccc;">${contactInfo.email} &nbsp;|&nbsp; ${contactInfo.phone}</p>
            <p style="margin: 5px 0; font-size: 12px; color: #ccc;">${billingInfo.direccion}, ${billingInfo.localidad}, ${billingInfo.codigo_postal}</p>
          </div>
        </div>
        <div style="padding: 30px; text-align: center; border-top: 1px solid #222;">
          <p style="font-size: 10px; color: ${textMuted}; text-transform: uppercase; letter-spacing: 2px;">© ${new Date().getFullYear()} RUTAE.</p>
        </div>
      </div>
    `;

    await resend.emails.send({
      from: 'RUTAE Concierge <hola@rutae.com.mx>', 
      to: [contactInfo.email], 
      subject: subjectClient,
      html: htmlClient,
    });

    // --- NOTIFICACIÓN INTERNA ---
    const htmlInternal = `
      <div style="font-family: Arial, sans-serif; background-color: ${bgDark}; color: ${textWhite}; padding: 40px;">
        <h2 style="color: ${accentRed}; margin-top: 0;">NUEVO INGRESO (ETOMIN)</h2>
        <p style="font-size: 24px; font-weight: bold;">${formattedTotal}</p>
        <p style="color: ${textMuted};">ID Transacción: ${saleData.transactionId || saleData.authorizationNumber}</p>
        <hr style="border: 1px solid #222; margin: 30px 0;"/>
        <p><strong>Cliente:</strong> ${contactInfo.firstName} ${contactInfo.lastName}</p>
        <p><strong>Contacto:</strong> ${contactInfo.email} | ${contactInfo.phone}</p>
        <p><strong>Notas:</strong> ${orderNotes || 'Ninguna'}</p>
      </div>
    `;

    await resend.emails.send({
      from: 'RUTAE Sistema <hola@rutae.com.mx>',
      to: ['hola@rutae.com.mx'],
      subject: `[RESERVA PAGADA] ${formattedTotal} - ${contactInfo.firstName}`,
      html: htmlInternal,
    });

    return NextResponse.json({ success: true, bookingId: booking?.id });

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Error interno del servidor";
    return NextResponse.json({ success: false, message: errorMessage }, { status: 400 });
  }
}