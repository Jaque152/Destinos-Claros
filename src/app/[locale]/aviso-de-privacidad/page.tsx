"use client";

import { useLocale } from 'next-intl';
import { LegalPage } from "@/components/LegalPage";

export default function AvisoDePrivacidad() {
  const locale = useLocale();
  const isEn = locale === 'en';

  const sections = [
    {
      heading: isEn ? "How we protect your personal data" : "Cómo protegemos tus datos personales",
      content: isEn 
        ? "Last updated: August 2026\n\nThis Privacy Notice is issued in compliance with the Federal Law on Protection of Personal Data Held by Private Parties (hereinafter, the \"Law\") and its Regulations, as well as the Privacy Notice Guidelines issued by the corresponding authority in Mexico."
        : "Última actualización: Agosto 2026\n\nEl presente Aviso de Privacidad se emite en cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (en adelante, la \"Ley\") y su Reglamento, así como con los Lineamientos del Aviso de Privacidad emitidos por la autoridad correspondiente en México."
    },
    {
      heading: isEn ? "A. Identity and address of the controller" : "A. Identidad y domicilio del responsable",
      content: isEn
        ? "[RAZÓN SOCIAL], with tax address at [DIRECCIÓN FISCAL], registered under RFC [RFC], is the legal entity responsible for processing personal data collected through the website http://rutae.com.mx and its associated digital channels (hereinafter, the \"Platform\").\n\nFor any matter related to personal data protection, you can write to hola@rutae.com.mx."
        : "[RAZÓN SOCIAL], con domicilio fiscal en [DIRECCIÓN FISCAL], registrada bajo el RFC [RFC], es la persona moral responsable del tratamiento de los datos personales recabados a través del sitio web http://rutae.com.mx y sus canales digitales asociados (en adelante, la \"Plataforma\").\n\nPara cualquier asunto relacionado con la protección de datos personales, puedes escribir a hola@rutae.com.mx."
    },
    {
      heading: isEn ? "B. Personal data we collect" : "B. Datos personales que recabamos",
      content: isEn
        ? "Depending on your interaction with the Platform, we may collect the following categories of data:\n\n• Identification and contact data: full name, email, phone number, city of residence.\n• Booking data: selected route, chosen dates, number of companions, dietary restrictions, or special requirements.\n• Billing data: RFC, corporate name, tax address, CFDI usage (when a tax receipt is requested).\n• Payment data: processing is done through certified gateways; we do not directly store bank card data.\n• Browsing data: IP address, browser type, visited pages, session time, traffic source, data collected through cookies."
        : "Dependiendo del tipo de interacción que tengas con la Plataforma, podemos recabar las siguientes categorías de datos:\n\n• Datos de identificación y contacto: nombre completo, correo electrónico, número telefónico, ciudad de residencia.\n• Datos de reserva: ruta seleccionada, fechas elegidas, número de acompañantes, restricciones alimentarias o requerimientos especiales.\n• Datos de facturación: RFC, razón social, dirección fiscal, uso de CFDI (cuando se solicita comprobante fiscal).\n• Datos de pago: el procesamiento se realiza a través de pasarelas certificadas; no almacenamos directamente datos de tarjeta bancaria.\n• Datos de navegación: dirección IP, tipo de navegador, páginas visitadas, tiempo de sesión, origen del tráfico, datos recabados a través de cookies."
    },
    {
      heading: isEn ? "C. Purposes of treatment" : "C. Finalidades del tratamiento",
      content: isEn
        ? "The personal data we collect is used for the following primary purposes, necessary for the provision of the service:\n\n• Confirm, manage, and follow up on your reservation.\n• Process payments and issue the corresponding tax receipts.\n• Coordinate logistics with local guides, hosts, and allied providers.\n• Address inquiries, doubts, and support requests.\n• Manage cancellations, modifications, and refunds according to applicable policies.\n• Comply with contractual, tax, and legal obligations.\n\nAdditionally, and always with your prior consent, we may use your data for secondary purposes such as sending promotional communications, satisfaction surveys, and personalized recommendations. You may object to these purposes at any time without affecting the main service provision."
        : "Los datos personales que recabamos se utilizan para las siguientes finalidades primarias, necesarias para la prestación del servicio:\n\n• Confirmar, gestionar y dar seguimiento a tu reserva.\n• Procesar pagos y emitir comprobantes fiscales correspondientes.\n• Coordinar logística con guías locales, anfitriones y proveedores aliados.\n• Atender consultas, dudas y solicitudes de soporte.\n• Gestionar cancelaciones, modificaciones y reembolsos conforme a las políticas aplicables.\n• Cumplir obligaciones contractuales, fiscales y legales.\n\nAdicionalmente, y siempre con tu consentimiento previo, podemos utilizar tus datos para finalidades secundarias como envío de comunicaciones promocionales, encuestas de satisfacción y recomendaciones personalizadas. Puedes oponerte a estas finalidades en cualquier momento sin que ello afecte la prestación del servicio principal."
    },
    {
      heading: isEn ? "D. Legal basis and consent" : "D. Base legal y consentimiento",
      content: isEn
        ? "The processing of your personal data is based on the consent you grant by using the Platform, completing forms, making a reservation, or expressly accepting this Notice. For sensitive or financial data, your express consent will be required according to the Law."
        : "El tratamiento de tus datos personales se realiza con base en el consentimiento que otorgas al utilizar la Plataforma, completar formularios, realizar una reserva o aceptar de forma expresa el presente Aviso. Para datos sensibles o financieros se requerirá tu consentimiento expreso conforme a la Ley."
    },
    {
      heading: isEn ? "E. Payments and third-party processors" : "E. Pagos y terceros procesadores",
      content: isEn
        ? "Payments made on the Platform are processed through PCI-DSS certified payment gateways (among others: Etomin, Stripe, MercadoPago, depending on availability). These third parties process your financial data according to their own privacy notices. We do not store card numbers, CVVs, or similar data on our servers."
        : "Los pagos efectuados en la Plataforma se procesan a través de pasarelas de pago certificadas bajo el estándar PCI-DSS (entre otras: Etomin, Stripe, MercadoPago, según disponibilidad). Estos terceros tratan tus datos financieros conforme a sus propios avisos de privacidad. No almacenamos números de tarjeta, CVV ni datos similares en nuestros servidores."
    },
    {
      heading: isEn ? "F. Data transfers" : "F. Transferencias de datos",
      content: isEn
        ? "Your personal data may be transferred to third parties only when necessary to provide the service or as required by current regulations. Transfers are made under confidentiality agreements and only to the following recipients:\n\n• Payment processors to complete the transaction.\n• Logistics providers, guides, and hosts operating the contracted experience.\n• Competent authorities when legally required.\n• Technology hosting, analytics, and customer service providers, subject to contract.\n\nWe do not sell, rent, or market your data to third parties."
        : "Tus datos personales podrán transferirse a terceros únicamente cuando sea necesario para la prestación del servicio o lo exija la normatividad vigente. Las transferencias se realizan bajo acuerdos de confidencialidad y solo a los siguientes destinatarios:\n\n• Procesadores de pago para concretar la transacción.\n• Proveedores logísticos, guías y anfitriones que operan la experiencia contratada.\n• Autoridades competentes cuando exista requerimiento legal.\n• Servicios tecnológicos de hospedaje, analítica y atención al cliente, sujetos a contrato.\n\nNo vendemos, alquilamos ni comercializamos tus datos a terceros."
    },
    {
      heading: isEn ? "G. Cookies and similar technologies" : "G. Cookies y tecnologías similares",
      content: isEn
        ? "The Platform uses its own and third-party cookies to remember your preferences, keep your session active, analyze site usage, and improve the experience. You can manage cookies from your browser settings. Some site features may not operate correctly if you disable them."
        : "La Plataforma utiliza cookies propias y de terceros para recordar tus preferencias, mantener tu sesión activa, analizar uso del sitio y mejorar la experiencia. Puedes administrar las cookies desde la configuración de tu navegador. Algunas funciones del sitio pueden no operar correctamente si las deshabilitas."
    },
    {
      heading: isEn ? "H. Conservation period" : "H. Plazo de conservación",
      content: isEn
        ? "Your personal data is retained for the time necessary to fulfill the described purposes and applicable legal obligations, mainly tax-related (five years according to the Federal Tax Code). Subsequently, the data will be securely blocked and deleted."
        : "Tus datos personales se conservan durante el tiempo necesario para cumplir las finalidades descritas y las obligaciones legales aplicables, principalmente las de carácter fiscal (cinco años conforme al Código Fiscal de la Federación). Posteriormente, los datos serán bloqueados y eliminados de forma segura."
    },
    {
      heading: isEn ? "I. Security measures" : "I. Medidas de seguridad",
      content: isEn
        ? "We implement reasonable administrative, technical, and physical measures to protect your personal data against unauthorized access, alteration, loss, or misuse. This includes encryption in transit (TLS), access control, and internal management protocols. In the event of a significant security breach, we will notify you through the registered contact means."
        : "Implementamos medidas administrativas, técnicas y físicas razonables para proteger tus datos personales contra accesos no autorizados, alteración, pérdida o uso indebido. Esto incluye cifrado en tránsito (TLS), control de accesos y protocolos internos de gestión. En caso de una vulneración de seguridad significativa, te notificaremos por los medios de contacto registrados."
    },
    {
      heading: isEn ? "J. ARCO Rights and exercise mechanisms" : "J. Derechos ARCO y mecanismos de ejercicio",
      content: isEn
        ? "You have the right to Access, Rectify, Cancel, and Oppose the processing of your personal data (ARCO rights), as well as to revoke your consent or limit its use or disclosure. To exercise them, send a request to hola@rutae.com.mx with the following data:\n\n• Full name and contact method for response.\n• Valid official identification (digital).\n• Clear and precise description of the right you wish to exercise.\n• Documentation supporting your request, if applicable.\n\nWe will respond within 20 business days following the receipt of the request, in accordance with the Law."
        : "Tienes derecho a Acceder, Rectificar, Cancelar y Oponerte al tratamiento de tus datos personales (derechos ARCO), así como a revocar tu consentimiento o limitar el uso o divulgación. Para ejercerlos envía una solicitud a hola@rutae.com.mx con los siguientes datos:\n\n• Nombre completo y medio de contacto para responder.\n• Identificación oficial vigente (digital).\n• Descripción clara y precisa del derecho que deseas ejercer.\n• Documentación que sustente tu solicitud, si aplica.\n\nTe responderemos dentro de los 20 días hábiles siguientes a la recepción de la solicitud, conforme a la Ley."
    },
    {
      heading: isEn ? "K. Modifications to the Privacy Notice" : "K. Modificaciones al Aviso de Privacidad",
      content: isEn
        ? "We reserve the right to modify this Notice to reflect changes in legislation, internal practices, or services offered. Any substantial change will be notified through the Platform or by email. The current version will always be available at this same URL."
        : "Nos reservamos el derecho de modificar este Aviso para reflejar cambios en la legislación, prácticas internas o servicios ofrecidos. Cualquier cambio sustancial será notificado a través de la Plataforma o por correo electrónico. La versión vigente siempre estará disponible en esta misma URL."
    }
  ];

  return <LegalPage title={isEn ? "Privacy Policy" : "Aviso de Privacidad"} sections={sections} />;
}