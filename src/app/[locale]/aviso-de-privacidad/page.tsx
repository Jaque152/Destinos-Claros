"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function AvisoDePrivacidad() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn ? "Privacy Notice" : "Aviso de Privacidad",
      content: isEn ? `Effective date: December 2026` : `Fecha de vigencia: Diciembre 2026`,
    },
    {
      heading: isEn ? "Section 1. Who Processes Your Data" : "Sección 1. Quién trata tus datos",
      content: isEn
        ? `At Destinos Claros, located at Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Mexico City, CDMX, website https://destinosclaros.com.mx, and email hello@destinosclaros.com.mx, we process your personal data as the data controller, in accordance with Mexican personal data protection legislation.

This notice applies to personal data collected through our website, contact forms, reservation forms, personalized experience forms, email, messaging, customer service, commercial communications, and payment processes associated with our gastronomic and cultural experiences in Mexico.`
        : `En Destinos Claros, con domicilio en Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Ciudad de México, CDMX, sitio https://destinosclaros.com.mx y correo hello@destinosclaros.com.mx, tratamos tus datos personales en nuestra calidad de responsable, conforme a la legislación mexicana en materia de protección de datos personales.

Este aviso aplica a los datos personales que recabamos a través del sitio web, formularios de contacto, formularios de reservación, formularios de experiencias personalizadas, correo electrónico, mensajería, atención comercial y procesos de pago vinculados con nuestras experiencias gastronómicas y culturales en México.`,
    },
    {
      heading: isEn ? "Section 2. What Data We Collect" : "Sección 2. Qué datos recabamos",
      content: isEn
        ? `We may collect identification and contact information, such as your first name, last name, email address, telephone number, and city or country of origin when you contact us, request information, or initiate a reservation.

We may also collect information related to your request or purchase, such as the experience of interest, destination, tentative dates, number of people, group type, estimated budget, travel preferences, additional comments, and any information you provide to help us design or manage a standard or personalized experience.

If you proceed with a reservation or payment, we may also collect operational and transaction data, such as the reserved experience, amount, date, reference number, confirmations, payment status, and billing information you provide.

Complete banking or card details may be processed directly by payment service providers depending on the payment flow enabled on the website.

When browsing https://destinosclaros.com.mx, we may also collect technical and usage information, such as IP address, browser, operating system, pages visited, access times, cookie preferences, and interactions within the website.`
        : `Podemos recabar datos de identificación y contacto, tales como: nombre, apellidos, correo electrónico, teléfono y ciudad o país de procedencia, cuando nos escribes, solicitas información o inicias una reservación.

También podemos recabar datos relacionados con tu solicitud o contratación, como experiencia de interés, destino, fechas tentativas, número de personas, tipo de grupo, presupuesto estimado, preferencias de viaje, comentarios adicionales y cualquier información que nos compartas para diseñar o gestionar una experiencia estándar o personalizada.

Si avanzas con una reservación o pago, podemos recabar además datos de operación y transacción, como experiencia reservada, monto, fecha, folio, confirmaciones, estatus de pago y datos de facturación que nos proporciones.

Los datos bancarios completos o de tarjeta podrán ser tratados directamente por proveedores de pago según el flujo habilitado en el sitio.

Al navegar en https://destinosclaros.com.mx, también podemos recabar datos técnicos y de uso, como dirección IP, navegador, sistema operativo, páginas visitadas, horarios de acceso, preferencias de cookies e interacciones dentro del sitio.`,
    },
    {
      heading: isEn ? "Section 3. Third-Party and Minors' Data" : "Sección 3. Datos de terceros y de menores",
      content: isEn
        ? `If you make a reservation for other people, you declare that you have authorization to share their data and to inform them of this notice, as applicable.

You should only provide us with the information strictly necessary to manage the experience.

If information regarding minors or dietary restrictions, allergies, health conditions, or mobility is shared in order to organize an experience, such information should only be provided when strictly necessary for the safety or proper operation of the experience.`
        : `Si realizas una reservación para otras personas, declaras que cuentas con autorización para compartir sus datos y para hacerles del conocimiento este aviso, en la medida aplicable.

Solo debes proporcionarnos los datos estrictamente necesarios para gestionar la experiencia.

Si para atender una experiencia llegaran a compartirse datos sobre menores de edad, alergias, restricciones alimentarias, condiciones de salud o movilidad, esos datos deberán enviarse solo cuando sean estrictamente necesarios para la seguridad o adecuada operación de la experiencia.`,
    },
    {
      heading: isEn ? "Section 4. How We Use Your Data" : "Sección 4. Para qué usamos tus datos",
      content: isEn
        ? `We use your personal data for primary purposes necessary for our relationship with you, including: responding to information requests; preparing quotations; managing reservations; organizing gastronomic and cultural experiences; processing payments; issuing tax receipts when applicable; and providing support before, during, and after the experience.

Additionally, we may use your contact information to send you updates or recommendations related to Destinos Claros. If you do not want your data to be used for these secondary purposes, you may email hello@destinosclaros.com.mx stating your objection.`
        : `Usamos tus datos personales para finalidades primarias necesarias para nuestra relación contigo, entre ellas: atender solicitudes de información; cotizar o preparar propuestas; gestionar reservaciones; organizar experiencias gastronómicas y culturales; procesar pagos; emitir comprobantes fiscales cuando proceda; y dar soporte antes, durante y después de la experiencia.

De manera adicional, podremos usar tus datos de contacto para enviarte novedades o recomendaciones relacionadas con Destinos Claros. Si no deseas que tus datos se utilicen para estas finalidades secundarias, puedes escribirnos a hello@destinosclaros.com.mx indicando tu negativa.`,
    },
    {
      heading: isEn ? "Section 5. Who We Share Your Data With" : "Sección 5. Con quién compartimos tus datos",
      content: isEn
        ? `We may disclose your data to service providers acting on our behalf to operate the website, host information, send emails, or process payments, as well as the minimum necessary operational information with guides, traditional cooks, producers, transportation, or accommodation providers involved in the experience.`
        : `Podemos remitir tus datos a proveedores que actúan por nuestra cuenta para operar el sitio, alojar información, enviar correos o procesar pagos, así como compartir información operativa mínima con guías, cocineras tradicionales, productores, transportistas u hospedajes que intervengan en la experiencia.`,
    },
    {
      heading: isEn ? "Section 6. Cookies and Similar Technologies" : "Sección 6. Cookies y tecnologías similares",
      content: isEn
        ? `At https://destinosclaros.com.mx, we may use cookies and similar technologies for the technical operation of the website, remembering preferences, and obtaining usage statistics. You may configure your browser to reject or delete cookies.`
        : `En https://destinosclaros.com.mx podemos usar cookies y tecnologías similares para el funcionamiento técnico del sitio, recordar preferencias y obtener estadísticas de uso. Puedes configurar tu navegador para rechazar o eliminar cookies.`,
    },
    {
      heading: isEn ? "Section 7. How Long We Retain Your Data" : "Sección 7. Cuánto tiempo conservamos tus datos",
      content: isEn
        ? `We will retain your personal data only for as long as necessary to fulfill the purposes described, manage reservations, tax obligations, and legal requirements.`
        : `Conservaremos tus datos personales solo durante el tiempo necesario para cumplir las finalidades descritas, atender reservaciones, obligaciones fiscales y requerimientos legales.`,
    },
    {
      heading: isEn ? "Section 8. How We Protect Your Information" : "Sección 8. Cómo protegemos tu información",
      content: isEn
        ? `We implement reasonable administrative, technical, and physical measures to protect your personal data against damage, loss, alteration, or unauthorized access.`
        : `Aplicamos medidas administrativas, técnicas y físicas razonables para proteger tus datos personales contra daño, pérdida, alteración o acceso no autorizado.`,
    },
    {
      heading: isEn ? "Section 9. Your Rights (ARCO)" : "Sección 9. Tus derechos (ARCO)",
      content: isEn
        ? `You may exercise your rights of access, rectification, cancellation, and opposition (ARCO rights) by emailing hello@destinosclaros.com.mx with the subject line "Data Protection". We will respond within a maximum of 20 business days.`
        : `Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (derechos ARCO) enviando un correo a hello@destinosclaros.com.mx con el asunto “Protección de Datos”. Responderemos dentro de un plazo máximo de 20 días hábiles.`,
    },
    {
      heading: isEn ? "Section 10. Changes to This Notice" : "Sección 10. Cambios a este aviso",
      content: isEn
        ? `We may update this Privacy Notice due to legal, operational, or commercial changes. The current version will be available at https://destinosclaros.com.mx.`
        : `Podemos actualizar este Aviso de Privacidad por cambios legales, operativos o comerciales. La versión vigente estará disponible en https://destinosclaros.com.mx.`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Privacy Notice" : "Aviso de Privacidad"}
      sections={sections}
    />
  );
}
