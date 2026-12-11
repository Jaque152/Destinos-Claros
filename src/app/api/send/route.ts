import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Destinos Claros <hello@destinosclaros.com.mx>';
const ADMIN_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || 'hello@destinosclaros.com.mx';

// Paleta "Sol de Oaxaca & Agave" — Destinos Claros
const bgLinen = '#FAF7F2';
const cardWhite = '#FFFFFF';
const textDark = '#2C221E';
const textMuted = '#7A6C63';
const borderWarm = '#E8DFD5';
const primaryTerracotta = '#CF4E26';
const secondarySage = '#E3ECE7';
const secondaryText = '#233E31';

export async function POST(req: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.error("[RESEND ERROR]: Falta RESEND_API_KEY en .env");
      return NextResponse.json({ success: false, error: "RESEND_API_KEY no configurada" }, { status: 500 });
    }

    const {
      type,
      locale,
      email,
      phone,
      customerName,
      destination,
      budget,
      startDate,
      travelers,
      message
    } = await req.json();

    const currentLocale = String(locale || 'es').toLowerCase();
    const isEnglish = currentLocale.startsWith('en');

    let subjectClient = "";
    let subjectAdmin = "";
    let titleClient = "";
    let textClient = "";

    if (type === 'QUOTE') {
      subjectClient = isEnglish
        ? "Request Received - Destinos Claros"
        : "Solicitud Recibida - Destinos Claros";
      subjectAdmin = `[DESTINOS CLAROS - COTIZACIÓN] ${destination || 'Destino Abierto'} - ${customerName}`;
      titleClient = isEnglish ? "TAILORED TRIP REQUEST" : "SOLICITUD DE COTIZACIÓN";
      textClient = isEnglish
        ? "We received your trip details. Our local team will prepare a clear, itemized proposal and reach out within 24 hours."
        : "Recibimos los detalles de tu viaje. Nuestro equipo preparará una propuesta clara y desglosada para responderte en menos de 24 horas.";
    } else {
      subjectClient = isEnglish
        ? "Message Received - Destinos Claros"
        : "Mensaje Recibido - Destinos Claros";
      subjectAdmin = `[DESTINOS CLAROS - CONTACTO] ${customerName}`;
      titleClient = isEnglish ? "MESSAGE RECEIVED" : "MENSAJE RECIBIDO";
      textClient = isEnglish
        ? "Thank you for writing to us. A member of our team will reply to your inquiry shortly."
        : "Gracias por escribirnos. Un integrante de nuestro equipo responderá a tu consulta muy pronto.";
    }

    const htmlClient = `
      <div style="background-color: ${bgLinen}; padding: 40px 16px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: ${textDark};">
        <div style="max-width: 600px; margin: 0 auto; background-color: ${cardWhite}; border: 1px solid ${borderWarm}; border-radius: 20px; overflow: hidden;">
          <div style="padding: 36px 32px; text-align: center; border-bottom: 1px solid ${borderWarm};">
            <h1 style="margin: 0; font-size: 28px; font-weight: 700; color: ${textDark}; letter-spacing: -0.5px;">
              Destinos <span style="color: ${primaryTerracotta};">Claros</span>
            </h1>
          </div>

          <div style="padding: 36px 32px;">
            <span style="display: inline-block; background-color: ${secondarySage}; color: ${secondaryText}; font-size: 11px; font-weight: 700; letter-spacing: 1px; padding: 6px 14px; border-radius: 999px; margin-bottom: 20px;">
              ${titleClient}
            </span>

            <h2 style="margin: 0 0 12px; font-size: 24px; font-weight: 700; color: ${textDark};">
              ${isEnglish ? 'Hello' : 'Hola'} ${customerName},
            </h2>
            <p style="font-size: 15px; line-height: 1.7; color: ${textMuted}; margin: 0 0 28px;">
              ${textClient}
            </p>

            <div style="background-color: ${bgLinen}; border: 1px solid ${borderWarm}; border-radius: 14px; padding: 22px 24px;">
              <h3 style="margin: 0 0 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: ${primaryTerracotta};">
                ${isEnglish ? "Summary of your request" : "Resumen de tu solicitud"}
              </h3>
              ${destination ? `<p style="margin: 5px 0; font-size: 13px; color: ${textDark};"><strong>${isEnglish ? "Destination:" : "Destino:"}</strong> ${destination}</p>` : ''}
              ${startDate ? `<p style="margin: 5px 0; font-size: 13px; color: ${textDark};"><strong>${isEnglish ? "Date:" : "Fecha:"}</strong> ${startDate}</p>` : ''}
              ${travelers ? `<p style="margin: 5px 0; font-size: 13px; color: ${textDark};"><strong>${isEnglish ? "Travelers:" : "Viajeros:"}</strong> ${travelers}</p>` : ''}
              ${budget ? `<p style="margin: 5px 0; font-size: 13px; color: ${textDark};"><strong>${isEnglish ? "Estimated budget:" : "Presupuesto estimado:"}</strong> ${budget}</p>` : ''}
              <p style="margin: 12px 0 0; font-size: 13px; color: ${textMuted}; font-style: italic;">"${message}"</p>
            </div>
          </div>

          <div style="padding: 20px 32px; text-align: center; background-color: ${bgLinen}; border-top: 1px solid ${borderWarm};">
            <p style="margin: 0; font-size: 12px; color: ${textMuted};">
              © ${new Date().getFullYear()} Destinos Claros · hello@destinosclaros.com.mx
            </p>
          </div>
        </div>
      </div>
    `;

    // Correo al cliente
    const { error: clientError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [email],
      subject: subjectClient,
      html: htmlClient,
    });
    if (clientError) {
      console.error("[RESEND SEND CLIENT ERROR]:", clientError);
      return NextResponse.json({ success: false, error: clientError.message }, { status: 500 });
    }

    // Correo interno al admin
    const htmlAdmin = `
      <div style="font-family: Arial, sans-serif; background-color: ${bgLinen}; color: ${textDark}; padding: 32px;">
        <div style="max-width: 560px; margin: 0 auto; background-color: ${cardWhite}; border: 1px solid ${borderWarm}; border-radius: 16px; padding: 28px;">
          <span style="display: inline-block; background-color: ${primaryTerracotta}; color: #ffffff; font-size: 11px; font-weight: bold; padding: 4px 12px; border-radius: 999px; margin-bottom: 16px;">
            DESTINOS CLAROS · ${type === 'QUOTE' ? 'COTIZACIÓN' : 'CONTACTO'}
          </span>
          <h2 style="margin: 0 0 16px; font-size: 20px; color: ${textDark};">Nueva solicitud recibida</h2>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Cliente:</strong> ${customerName}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Email:</strong> ${email}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Teléfono:</strong> ${phone}</p>
          ${type === 'QUOTE' ? `
            <p style="margin: 6px 0; font-size: 14px;"><strong>Destino:</strong> ${destination}</p>
            <p style="margin: 6px 0; font-size: 14px;"><strong>Fecha:</strong> ${startDate}</p>
            <p style="margin: 6px 0; font-size: 14px;"><strong>Viajeros:</strong> ${travelers}</p>
            <p style="margin: 6px 0; font-size: 14px;"><strong>Presupuesto:</strong> ${budget}</p>
          ` : ''}
          <hr style="border: none; border-top: 1px solid ${borderWarm}; margin: 20px 0;"/>
          <p style="margin: 0 0 6px; font-size: 13px; font-weight: bold;">Mensaje:</p>
          <p style="margin: 0; font-size: 14px; color: ${textMuted};">${message}</p>
        </div>
      </div>
    `;

    const { error: adminError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [ADMIN_EMAIL],
      subject: subjectAdmin,
      html: htmlAdmin,
    });
    if (adminError) {
      console.error("[RESEND SEND ADMIN ERROR]:", adminError);
      return NextResponse.json({ success: false, error: adminError.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Error enviando correo";
    console.error("[RESEND CATCH ERROR]:", errorMessage);
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
