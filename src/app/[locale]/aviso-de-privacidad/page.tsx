
"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function AvisoDePrivacidad() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn
        ? "Privacy Notice"
        : "Aviso de Privacidad",
      content: isEn
        ? `Effective date: October 2026`
        : `Fecha de vigencia: Octubre 2026`,
    },
    {
      heading: isEn
        ? "Section 1. Who Processes Your Data"
        : "Sección 1. Quién trata tus datos",
      content: isEn
        ? `At Rutae, with RFC [PENDING], located at Concha De Villareal 8, San Simón, Benito Juárez, 03660 Mexico City, CDMX, website https://rutae.com.mx, email hola@rutae.com.mx, and telephone +52 1 55 5440 9456, we process your personal data as the data controller, in accordance with Mexican personal data protection legislation.

This notice applies to personal data collected through our website, contact forms, reservation forms, personalized experience forms, email, messaging, customer service, commercial communications, and payment processes associated with our gastronomic and cultural experiences in Mexico.`
        : `En Rutae, con RFC [PENDIENTE], domicilio en Concha De Villareal 8, San Simón, Benito Juárez, 03660 Ciudad De México, CDMX, sitio https://rutae.com.mx, correo hola@rutae.com.mx y teléfono +52 1 55 5440 9456, tratamos tus datos personales en nuestra calidad de responsable, conforme a la legislación mexicana en materia de protección de datos personales.

Este aviso aplica a los datos personales que recabamos a través del sitio web, formularios de contacto, formularios de reservación, formularios de experiencias personalizadas, correo electrónico, mensajería, atención comercial y procesos de pago vinculados con nuestras experiencias gastronómicas y culturales en México.`,
    },
    {
      heading: isEn
        ? "Section 2. What Data We Collect"
        : "Sección 2. Qué datos recabamos",
      content: isEn
        ? `We may collect identification and contact information, such as your first name, last name, email address, telephone number, and city or country of origin when you contact us, request information, or initiate a reservation.

We may also collect information related to your request or purchase, such as the experience of interest, destination, tentative dates, number of people, group type, estimated budget, travel preferences, additional comments, and any information you provide to help us design or manage a standard or personalized experience.

If you proceed with a reservation or payment, we may also collect operational and transaction data, such as the reserved experience, amount, date, reference number, confirmations, payment status, and billing information you provide.

Complete banking or card details may be processed directly by payment service providers depending on the payment flow enabled on the website.

When browsing https://rutae.com.mx, we may also collect technical and usage information, such as IP address, browser, operating system, pages visited, access times, cookie preferences, and interactions within the website.`
        : `Podemos recabar datos de identificación y contacto, tales como: nombre, apellidos, correo electrónico, teléfono y ciudad o país de procedencia, cuando nos escribes, solicitas información o inicias una reservación.

También podemos recabar datos relacionados con tu solicitud o contratación, como experiencia de interés, destino, fechas tentativas, número de personas, tipo de grupo, presupuesto estimado, preferencias de viaje, comentarios adicionales y cualquier información que nos compartas para diseñar o gestionar una experiencia estándar o personalizada.

Si avanzas con una reservación o pago, podemos recabar además datos de operación y transacción, como experiencia reservada, monto, fecha, folio, confirmaciones, estatus de pago y datos de facturación que nos proporciones.

Los datos bancarios completos o de tarjeta podrán ser tratados directamente por proveedores de pago según el flujo habilitado en el sitio.

Al navegar en https://rutae.com.mx, también podemos recabar datos técnicos y de uso, como dirección IP, navegador, sistema operativo, páginas visitadas, horarios de acceso, preferencias de cookies e interacciones dentro del sitio.`,
    },
    {
      heading: isEn
        ? "Section 3. Third-Party and Minors' Data"
        : "Sección 3. Datos de terceros y de menores",
      content: isEn
        ? `If you make a reservation for other people, you declare that you have authorization to share their data and to inform them of this notice, as applicable.

You should only provide us with the information strictly necessary to manage the experience.

Some forms may refer to groups that include children or adolescents. Therefore, if you provide information related to minors as part of a group or personalized reservation, we ask that it be limited to what is strictly necessary for the logistics of the experience and that it be provided by their mother, father, or legal guardian, or by an adult authorized to organize the reservation.

We do not ordinarily request sensitive personal data.

If information regarding allergies, dietary restrictions, health conditions, or mobility is shared in order to organize an experience, such information should only be provided when strictly necessary for the safety or proper operation of the experience, and it will be understood that it was provided with knowledge of its specific purpose.`
        : `Si realizas una reservación para otras personas, declaras que cuentas con autorización para compartir sus datos y para hacerles del conocimiento este aviso, en la medida aplicable.

Solo debes proporcionarnos los datos estrictamente necesarios para gestionar la experiencia.

En algunos formularios puede existir referencia a grupos con niñas, niños o adolescentes. Por ello, si nos compartes información relacionada con menores de edad dentro de una reservación grupal o personalizada, pedimos que se limite a lo estrictamente necesario para la logística de la experiencia y que quien la proporcione sea su madre, padre o tutor, o una persona adulta facultada para organizar la reservación.

No solicitamos de forma ordinaria datos personales sensibles.

Si para atender una experiencia llegaran a compartirse datos sobre alergias, restricciones alimentarias, condiciones de salud o movilidad, esos datos deberán enviarse solo cuando sean estrictamente necesarios para la seguridad o adecuada operación de la experiencia, y se entenderá que fueron proporcionados con conocimiento de su finalidad específica.`,
    },
    {
      heading: isEn
        ? "Section 4. How We Use Your Data"
        : "Sección 4. Para qué usamos tus datos",
      content: isEn
        ? `We use your personal data for primary purposes necessary for our relationship with you, including: responding to information requests; following up on inquiries; preparing quotations or proposals; managing reservations; confirming availability; organizing gastronomic and cultural experiences; coordinating itineraries, schedules, meeting points, and operational details; processing payments; issuing tax receipts when applicable; providing support before, during, and after the experience; and complying with legal and contractual obligations.

We may also use the information you provide to tailor the experience to your request, for example, according to destination, duration, number of participants, group type, or interest in a personalized experience.

Additionally, and not as a requirement for contracting our services, we may use your contact information to send you updates, experience recommendations, news, content, invitations, launches, or promotional communications related to Rutae.

If you do not want your data to be used for these secondary purposes, you may email hola@rutae.com.mx stating your objection. This will not affect your inquiry, reservation, or contracted services.`
        : `Usamos tus datos personales para finalidades primarias necesarias para nuestra relación contigo, entre ellas: atender solicitudes de información; dar seguimiento a consultas; cotizar o preparar propuestas; gestionar reservaciones; confirmar disponibilidad; organizar experiencias gastronómicas y culturales; coordinar itinerarios, horarios, puntos de encuentro y detalles operativos; procesar pagos; emitir comprobantes fiscales cuando proceda; dar soporte antes, durante y después de la experiencia; y cumplir obligaciones legales y contractuales.

También podemos usar la información que nos compartas para adaptar la experiencia a tu solicitud, por ejemplo, según destino, duración, número de personas, tipo de grupo o interés en una experiencia personalizada.

De manera adicional y no necesaria para la contratación, podremos usar tus datos de contacto para enviarte novedades, recomendaciones de experiencias, noticias, contenidos, invitaciones, lanzamientos o comunicaciones promocionales relacionadas con Rutae.

Si no deseas que tus datos se utilicen para estas finalidades secundarias, puedes escribirnos a hola@rutae.com.mx indicando tu negativa; ello no afectará tu solicitud, reservación ni los servicios contratados.`,
    },
    {
      heading: isEn
        ? "Section 5. Who We Share Your Data With"
        : "Sección 5. Con quién compartimos tus datos",
      content: isEn
        ? `We may disclose your data to service providers acting on our behalf to operate the website, host information, send emails, manage forms, provide technical support, or process payments.

These third parties act as data processors and must handle the data according to our instructions and under confidentiality obligations.

We may also share the minimum necessary operational information with guides, traditional cooks, producers, host communities, transportation providers, accommodation providers, or other service providers involved in the experience, only when necessary to manage a reservation or properly provide the contracted service.

Outside of these circumstances, we will only transfer your data when there is consent, a legal obligation, or a requirement from a competent authority.

If a transfer other than those necessary or legally permitted is required, you will be informed when applicable.`
        : `Podemos remitir tus datos a proveedores que actúan por nuestra cuenta para operar el sitio, alojar información, enviar correos, gestionar formularios, brindar soporte tecnológico o procesar pagos.

Estos terceros actúan como encargados y deben tratar los datos conforme a nuestras instrucciones y bajo deberes de confidencialidad.

También podremos compartir información operativa mínima con guías, cocineras tradicionales, productores, comunidades anfitrionas, transportistas, hospedajes u otros prestadores que intervengan en la experiencia, únicamente cuando ello sea necesario para gestionar una reservación o prestar correctamente el servicio contratado.

Fuera de esos supuestos, solo transferiremos tus datos cuando exista consentimiento, obligación legal o requerimiento de autoridad competente.

Si en algún caso se requiere una transferencia distinta a las necesarias o legalmente permitidas, se te informará cuando corresponda.`,
    },
    {
      heading: isEn
        ? "Section 6. Cookies and Similar Technologies"
        : "Sección 6. Cookies y tecnologías similares",
      content: isEn
        ? `At https://rutae.com.mx, we may use cookies and similar technologies for the technical operation of the website, remembering preferences, measuring browsing activity, improving the user experience, and obtaining usage statistics.

These tools may collect information such as IP address, browser type, language, pages visited, visit duration, and basic interaction patterns.

You may configure your browser to reject or delete cookies, although some website functions may be affected.

If the website incorporates a cookie management panel, the active and optional categories must correspond to the information provided in this notice.`
        : `En https://rutae.com.mx podemos usar cookies y tecnologías similares para el funcionamiento técnico del sitio, recordar preferencias, medir navegación, mejorar la experiencia del usuario y obtener estadísticas de uso.

Estas herramientas pueden recabar información como dirección IP, tipo de navegador, idioma, páginas visitadas, duración de la visita y patrones básicos de interacción.

Puedes configurar tu navegador para rechazar o eliminar cookies, aunque algunas funciones del sitio podrían verse afectadas.

Si el sitio incorpora un panel de cookies, las categorías activas y opcionales deberán corresponder con lo informado en este aviso.`,
    },
    {
      heading: isEn
        ? "Section 7. How Long We Retain Your Data"
        : "Sección 7. Cuánto tiempo conservamos tus datos",
      content: isEn
        ? `We will retain your personal data only for as long as necessary to fulfill the purposes described, manage reservations, clarifications, rescheduling, cancellations, tax obligations, legal requirements, and the defense of rights.

Afterward, the data may remain blocked for the period required by applicable regulations before its permanent deletion.

Specific retention periods may vary depending on the type of interaction, for example, a general inquiry, an incomplete reservation, an experience that was actually contracted, or a billing request.`
        : `Conservaremos tus datos personales solo durante el tiempo necesario para cumplir las finalidades descritas, atender reservaciones, aclaraciones, reprogramaciones, cancelaciones, obligaciones fiscales, requerimientos legales y defensa de derechos.

Posteriormente, los datos podrán permanecer bloqueados por el plazo que exija la normativa aplicable antes de su supresión definitiva.

Los plazos concretos pueden variar según el tipo de interacción, por ejemplo, una consulta general, una reservación no concluida, una experiencia efectivamente contratada o una solicitud de facturación.`,
    },
    {
      heading: isEn
        ? "Section 8. How We Protect Your Information"
        : "Sección 8. Cómo protegemos tu información",
      content: isEn
        ? `We implement reasonable administrative, technical, and physical measures to protect your personal data against damage, loss, alteration, destruction, or unauthorized use, access, or processing.

These measures include access controls, internal information management, and restricted use by authorized personnel or providers who need to participate in the operation.

If a security breach occurs that significantly affects your financial or moral rights, we will adopt the measures established by applicable legislation and provide the corresponding notification.`
        : `Aplicamos medidas administrativas, técnicas y físicas razonables para proteger tus datos personales contra daño, pérdida, alteración, destrucción o uso, acceso o tratamiento no autorizado.

Estas medidas incluyen controles de acceso, gestión interna de la información y uso restringido por parte de personal autorizado o proveedores que deban intervenir en la operación.

Si llegara a ocurrir una vulneración de seguridad que afecte de forma significativa tus derechos patrimoniales o morales, adoptaremos las medidas previstas por la legislación aplicable y realizaremos la notificación correspondiente.`,
    },
    {
      heading: isEn
        ? "Section 9. Your Rights"
        : "Sección 9. Tus derechos",
      content: isEn
        ? `You may exercise your rights of access, rectification, cancellation, and opposition (ARCO rights), as well as revoke your consent or request limitations on the use or disclosure of your data, in cases permitted by law.

Requests must be sent to hola@rutae.com.mx with the subject line "Data Protection" and must include your name, contact information for our response, a clear description of your request, and, where applicable, documents proving your identity or legal representation.

We will respond within a maximum of 20 business days and, if the request is approved, we will make it effective within the following 15 business days.

If we require additional information to locate or process your data, we will request it within the applicable legal period.

If you believe your right to personal data protection has been violated, you may contact the Secretariat of Anti-Corruption and Good Governance (Secretaría Anticorrupción y Buen Gobierno), the competent authority for the protection of personal data held by private parties.`
        : `Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición, así como revocar tu consentimiento o solicitar la limitación del uso o divulgación de tus datos, en los casos permitidos por la ley.

La solicitud deberá enviarse a hola@rutae.com.mx con el asunto “Protección de Datos” e incluir tu nombre, medios para responderte, descripción clara de tu solicitud y, en su caso, documentos que acrediten tu identidad o representación.

Responderemos dentro del plazo máximo de 20 días hábiles y, si la solicitud resulta procedente, la haremos efectiva dentro de los 15 días hábiles siguientes.

Si necesitamos información adicional para localizar o procesar tus datos, te la solicitaremos dentro del plazo legal aplicable.

Si consideras que tu derecho a la protección de datos personales ha sido vulnerado, puedes acudir ante la Secretaría Anticorrupción y Buen Gobierno, autoridad competente en materia de protección de datos personales en posesión de los particulares.`,
    },
    {
      heading: isEn
        ? "Section 10. Changes to This Notice"
        : "Sección 10. Cambios a este aviso",
      content: isEn
        ? `We may update this Privacy Notice due to legal, operational, technological, or commercial changes.

The current version will be available at https://rutae.com.mx with its corresponding effective date.

This notice is governed by Mexican legislation.`
        : `Podemos actualizar este Aviso de Privacidad por cambios legales, operativos, tecnológicos o comerciales.

La versión vigente estará disponible en https://rutae.com.mx con su fecha de vigencia correspondiente.

El presente aviso se rige por la legislación mexicana.`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Privacy Notice" : "Aviso de Privacidad"}
      sections={sections}
    />
  );
}
