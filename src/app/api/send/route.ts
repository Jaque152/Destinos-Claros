import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const bgDark = '#0a0a0a';
const textWhite = '#ffffff';
const textMuted = '#888888';
const accentRed = '#9b1c31';

export async function POST(req: Request) {
  try {
    const { type, locale, email, phone, customerName, destination, budget, startDate, travelers, message } = await req.json();

    const currentLocale = String(locale || 'es').toLowerCase();
    const isEnglish = currentLocale.startsWith('en');

    let subjectClient = "";
    let subjectAdmin = "";
    let titleClient = "";
    let textClient = "";

    if (type === 'QUOTE') {
      subjectClient = isEnglish ? "Vision Received - RUTAE." : "Visión Recibida - RUTAE.";
      subjectAdmin = `[NUEVA COTIZACIÓN] ${destination || 'Destino Abierto'} - ${customerName}`;
      titleClient = isEnglish ? "CURATION REQUEST" : "SOLICITUD DE CURADURÍA";
      textClient = isEnglish 
        ? "Your sensory vision is in the hands of our curators. We will reach out within 24 hours with a preliminary proposal tailored to your expectations."
        : "Tu visión sensorial está en manos de nuestros curadores. Nos pondremos en contacto en menos de 24 horas con una propuesta preliminar adaptada a tus expectativas.";
    } else {
      subjectClient = isEnglish ? "Message Received - RUTAE." : "Mensaje Recibido - RUTAE.";
      subjectAdmin = `[NUEVO CONTACTO] - ${customerName}`;
      titleClient = isEnglish ? "MESSAGE RECEIVED" : "MENSAJE RECIBIDO";
      textClient = isEnglish
        ? "Thank you for reaching out. A member of our concierge team will respond to your inquiry shortly."
        : "Gracias por contactarnos. Un miembro de nuestro equipo de concierge responderá a tu solicitud a la brevedad.";
    }

    const htmlClient = `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: auto; background-color: ${bgDark}; color: ${textWhite};">
        <div style="padding: 60px 40px; text-align: center; border-bottom: 1px solid #222;">
          <h1 style="margin: 0; font-size: 48px; font-weight: 900; letter-spacing: 4px;">RUTAE<span style="color: ${accentRed};">.</span></h1>
        </div>
        <div style="padding: 50px 40px;">
          <h2 style="margin-top: 0; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 3px; color: ${accentRed}; mb-6">
            ${titleClient}
          </h2>
          <p style="font-size: 24px; font-weight: bold; margin-bottom: 30px;">${isEnglish ? `Hello` : `Hola`} ${customerName},</p>
          <p style="font-size: 15px; line-height: 1.8; color: ${textMuted}; margin-bottom: 40px;">${textClient}</p>
          
          <div style="background-color: #111; padding: 30px; border-left: 2px solid ${accentRed};">
            <h3 style="margin: 0 0 20px; font-size: 10px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; color: ${textMuted};">
              ${isEnglish ? "Details of your request" : "Detalles de tu solicitud"}
            </h3>
            ${destination ? `<p style="margin: 5px 0; font-size: 12px; color: #ccc;"><strong>${isEnglish ? "Destination:" : "Destino:"}</strong> ${destination}</p>` : ''}
            ${startDate ? `<p style="margin: 5px 0; font-size: 12px; color: #ccc;"><strong>${isEnglish ? "Date:" : "Fecha:"}</strong> ${startDate}</p>` : ''}
            ${travelers ? `<p style="margin: 5px 0; font-size: 12px; color: #ccc;"><strong>${isEnglish ? "Travelers:" : "Viajeros:"}</strong> ${travelers}</p>` : ''}
            ${budget ? `<p style="margin: 5px 0; font-size: 12px; color: #ccc;"><strong>${isEnglish ? "Budget:" : "Inversión Estimada:"}</strong> ${budget}</p>` : ''}
            <p style="margin: 15px 0 0; font-size: 12px; color: #888; font-style: italic;">"${message}"</p>
          </div>
        </div>
        <div style="padding: 30px; text-align: center; border-top: 1px solid #222;">
          <p style="font-size: 10px; color: ${textMuted}; text-transform: uppercase; letter-spacing: 2px;">© ${new Date().getFullYear()} RUTAE.</p>
        </div>
      </div>
    `;

    // Correo al cliente
    await resend.emails.send({
      from: 'RUTAE Concierge <hola@rutae.com.mx>',
      to: [email],
      subject: subjectClient,
      html: htmlClient,
    });

    // Correo interno al admin
    const htmlAdmin = `
      <div style="font-family: Arial, sans-serif; background-color: ${bgDark}; color: ${textWhite}; padding: 40px;">
        <h2 style="color: ${accentRed}; margin-top: 0;">NUEVO REQUERIMIENTO</h2>
        <hr style="border: 1px solid #222; margin: 30px 0;"/>
        <p><strong>Cliente:</strong> ${customerName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone}</p>
        ${type === 'QUOTE' ? `
          <p><strong>Destino:</strong> ${destination}</p>
          <p><strong>Fecha:</strong> ${startDate}</p>
          <p><strong>PAX:</strong> ${travelers}</p>
          <p><strong>Presupuesto:</strong> ${budget}</p>
        ` : ''}
        <hr style="border: 1px solid #222; margin: 30px 0;"/>
        <p><strong>Mensaje:</strong></p>
        <p style="color: #ccc;">${message}</p>
      </div>
    `;

    await resend.emails.send({
      from: 'RUTAE Sistema <hola@rutae.com.mx>',
      to: ['hola@rutae.com.mx'],
      subject: subjectAdmin,
      html: htmlAdmin,
    });

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Error enviando correo";
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}