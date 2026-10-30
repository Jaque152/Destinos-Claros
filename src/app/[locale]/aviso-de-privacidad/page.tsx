
"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function AvisoDePrivacidad() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn
        ? "Privacy Policy"
        : "Política de privacidad",
      content: isEn
        ? `Last updated: October 2026

At Rutae, we are committed to protecting the privacy and security of the personal data you provide through our website, contact forms, quotation requests, reservations, and other communication channels related to our tourism and entertainment services.

This Privacy Policy is intended to inform you about the personal data we collect, how we use it, how we protect it, and the rights you have regarding such data.`
        : `Última actualización: Octubre de 2026

En Rutae nos comprometemos a proteger la privacidad y seguridad de los datos personales que nos proporciones a través de nuestro sitio web, formularios de contacto, solicitudes de cotización, reservaciones y demás medios de comunicación relacionados con nuestros servicios turísticos y de entretenimiento.

La presente Política de Privacidad tiene como finalidad informarte sobre qué datos personales recabamos, para qué los utilizamos, cómo los protegemos y cuáles son tus derechos respecto de dichos datos.`,
    },
    {
      heading: isEn
        ? "1. Data Controller"
        : "1. Responsable del tratamiento de los datos personales",
      content: isEn
        ? `The entity responsible for processing and protecting your personal data is:

• Trade name: Rutae
• Address: Concha de Villareal 8, San Simón, Benito Juárez, 03660 Mexico City, CDMX
• Email: hola@rutae.com.mx
• Phone: +52 1 55 5440 9456

For any matter related to this Privacy Policy or the processing of your personal data, you may contact us at hola@rutae.com.mx.`
        : `El responsable del tratamiento y protección de tus datos personales es:

• Nombre comercial: Rutae
• Domicilio: Concha de Villareal 8, San Simón, Benito Juárez, 03660 Ciudad de México, CDMX
• Correo electrónico: hola@rutae.com.mx
• Teléfono: +52 1 55 5440 9456

Para cualquier asunto relacionado con esta Política de Privacidad o con el tratamiento de tus datos personales, puedes comunicarte con nosotros a través del correo electrónico hola@rutae.com.mx.`,
    },
    {
      heading: isEn
        ? "2. Personal Data We May Collect"
        : "2. Datos personales que podemos recabar",
      content: isEn
        ? `Depending on your interaction with us, we may collect the following categories of personal data:

Identification and contact information

• Full name.
• Email address.
• Phone number.
• Address or location (when applicable).
• Information voluntarily provided through contact forms, chat, or direct communication channels.

Information related to the experience or service

When you request a quotation, we design an experience, or you purchase any of our services, we may request information necessary to prepare and provide the experience, such as:

• Tentative dates of the service or event.
• Destinations or venues of interest.
• Preferences and requirements for the experience.
• Type of service or package requested.
• Number of participants or visitors.
• Estimated budget.
• Information necessary to coordinate and complete the corresponding reservation.

We will only request the data necessary to address your inquiry, prepare a proposal, manage a reservation, or provide the contracted services.`
        : `Dependiendo de la interacción que tengas con nosotros, podremos recabar las siguientes categorías de datos personales:

Datos de identificación y contacto

• Nombre completo.
• Correo electrónico.
• Número telefónico.
• Dirección o ubicación (cuando aplique).
• Información proporcionada voluntariamente mediante formularios de contacto, chat o canales de comunicación directa.

Datos relacionados con la experiencia o servicio

Cuando solicites una cotización, diseñemos una experiencia o contrates alguno de nuestros servicios, podremos solicitar información necesaria para preparar y prestar la experiencia, como:

• Fechas tentativas del servicio o evento.
• Destinos o sedes de interés.
• Preferencias y requerimientos de la experiencia.
• Tipo de servicio o paquete solicitado.
• Número de participantes o visitantes.
• Presupuesto estimado.
• Información necesaria para coordinar y realizar la reservación correspondiente.

Únicamente solicitaremos los datos que resulten necesarios para atender tu solicitud, preparar una propuesta, gestionar una reservación o prestar los servicios contratados.`,
    },
    {
      heading: isEn
        ? "3. Sensitive Personal Data"
        : "3. Datos personales sensibles",
      content: isEn
        ? `Rutae does not ordinarily request sensitive personal data through its website.

If, for the proper provision of a service, it becomes essential to obtain information that may be considered sensitive under applicable legislation (such as medical or mobility requirements for participating in an activity), the corresponding consent will be requested whenever legally necessary, and such information will be used exclusively for the specific purpose for which it was collected.

We recommend that you do not provide sensitive information through contact forms unless it is necessary to address your request.`
        : `Rutae no solicita de manera ordinaria datos personales sensibles a través del sitio web.

En caso de que, para la adecuada prestación de un servicio, resulte indispensable conocer algún dato que pueda considerarse sensible conforme a la legislación aplicable (como especificaciones médicas o de movilidad para la realización de una actividad), se solicitará el consentimiento correspondiente cuando éste sea legalmente necesario y se utilizará únicamente para la finalidad específica para la cual fue recabado.

Te recomendamos no proporcionar mediante formularios de contacto información sensible que no sea necesaria para la atención de tu solicitud.`,
    },
    {
      heading: isEn
        ? "4. Purposes of Data Processing"
        : "4. Finalidades del tratamiento",
      content: isEn
        ? `The personal data you provide may be used for the following purposes:

Primary purposes

These are necessary to address your request and provide our services:

• Respond to questions, comments, and requests for information.
• Respond to quotation requests.
• Design, customize, and manage requested experiences and services.
• Understand your interests, tentative dates, and budget to prepare tailored proposals.
• Manage reservations, access arrangements, and schedule confirmations.
• Follow up on submitted proposals.
• Coordinate the operational delivery of services.
• Maintain communication with you before, during, and after service delivery.
• Provide customer service, support, and technical or logistical assistance.
• Manage payments, invoicing, and tax receipts when applicable.
• Comply with legal and contractual obligations.
• Handle clarifications, cancellations, refunds, or requests related to contracted services.
• Maintain necessary administrative and operational records.

Secondary purposes

Additionally, we may use your data to:

• Send information about new experiences, promotions, packages, and services.
• Conduct customer satisfaction and service quality surveys.
• Request opinions or feedback about the experience.
• Improve our services and customer support.
• Prepare internal statistics and website usage analyses.
• Send commercial and advertising communications.

If you do not want your personal data to be used for any secondary purpose, you may express your objection at any time by emailing hola@rutae.com.mx.

Refusing the use of your personal data for secondary purposes will not be grounds for denying the services or products you have requested or purchased.`
        : `Los datos personales que nos proporciones podrán ser utilizados para las siguientes finalidades:

Finalidades primarias

Son aquellas necesarias para atender tu solicitud y proporcionar nuestros servicios:

• Atender preguntas, comentarios y solicitudes de información.
• Responder solicitudes de cotización.
• Diseñar, personalizar y gestionar las experiencias y servicios solicitados.
• Conocer tus intereses, fechas tentativas y presupuesto para elaborar propuestas ajustadas.
• Gestionar reservaciones, accesos y confirmaciones de agenda.
• Dar seguimiento a las propuestas realizadas.
• Coordinar la prestación operativa de los servicios.
• Mantener comunicación contigo antes, durante y después de la prestación del servicio.
• Proporcionar atención, soporte y asistencia técnica o logística.
• Gestionar pagos, facturación y comprobantes fiscales cuando corresponda.
• Cumplir obligaciones legales y contractuales.
• Atender aclaraciones, cancelaciones, devoluciones o solicitudes relacionadas con los servicios contratados.
• Mantener registros administrativos y operativos necesarios.

Finalidades secundarias

De manera adicional, podremos utilizar tus datos para:

• Enviar información sobre nuevas experiencias, promociones, paquetes y servicios.
• Realizar encuestas de satisfacción y calidad en el servicio.
• Solicitar opiniones o comentarios sobre la experiencia.
• Mejorar nuestros servicios y la atención al cliente.
• Elaborar estadísticas internas y análisis de uso del sitio.
• Enviar comunicaciones comerciales y publicitarias.

Si no deseas que tus datos sean utilizados para alguna de las finalidades secundarias, podrás manifestarlo en cualquier momento enviando un correo electrónico a hola@rutae.com.mx.

La negativa para el uso de tus datos personales para finalidades secundarias no será motivo para negar los servicios o productos que hayas solicitado o contratado.`,
    },
    {
      heading: isEn
        ? "5. Legal Basis for Processing"
        : "5. Base legal para el tratamiento",
      content: isEn
        ? `The processing of your personal data will be carried out in accordance with the Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP) and other applicable Mexican legislation.

Depending on the purpose, we will process your data based on:

• Your express or implied consent.
• The need to execute or prepare a contract or provide a requested service.
• Compliance with legal and administrative obligations.
• Our legitimate interest in improving and securing our services, while respecting your rights and freedoms at all times.`
        : `El tratamiento de tus datos personales se realizará conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y demás legislación mexicana aplicable.

Dependiendo de la finalidad, trataremos tus datos con base en:

• Tu consentimiento expreso o tácito.
• La necesidad de ejecutar o preparar un contrato o la prestación de un servicio solicitado.
• El cumplimiento de obligaciones legales y administrativas.
• Nuestro interés legítimo para la mejora y seguridad de los servicios, respetando en todo momento tus derechos y libertades.`,
    },
    {
      heading: isEn
        ? "6. Use of Website Forms"
        : "6. Uso de formularios del sitio web",
      content: isEn
        ? `Our website rutae.com.mx provides forms through which you may submit information such as your name, email address, phone number, and message to request information, quotations, or personalized assistance.

The data submitted through these forms will be used to:

• Identify and contact the applicant.
• Address the specific inquiry or request.
• Prepare and send quotations or proposals.
• Provide timely follow-up to requests.

You must not provide personal information belonging to third parties without first obtaining the corresponding authorization from the data subject.`
        : `Nuestro sitio web rutae.com.mx cuenta con formularios mediante los cuales puedes proporcionar datos como nombre, correo electrónico, teléfono y mensaje para solicitar información, cotizaciones o atención personalizada.

Los datos proporcionados mediante dichos formularios serán utilizados para:

• Identificar y contactar al solicitante.
• Atender la consulta o requerimiento específico.
• Preparar y enviar cotizaciones o propuestas.
• Dar seguimiento oportuno a las solicitudes.

No deberás proporcionar información personal de terceros sin contar previamente con la autorización correspondiente del titular.`,
    },
    {
      heading: isEn
        ? "7. Transfer of Personal Data"
        : "7. Transferencia de datos personales",
      content: isEn
        ? `To design, coordinate, and execute certain experiences or services, we may share strictly necessary personal data with suppliers and business partners involved in delivering the contracted services.

Depending on the service, these third parties may include:

• Logistics and experience operators.
• Guides, instructors, or operational staff involved in activities.
• Transportation providers or providers of access to venues and facilities.
• Accommodation, food service, or complementary experience providers.
• Management platforms and intermediaries for tourism or entertainment services.

When a transfer of data occurs, we will seek to share only the information essential to fulfill the corresponding purpose and require third parties to maintain appropriate administrative, technical, and physical security measures in accordance with the law.

Likewise, transfers may be made without requiring consent when requested by a competent authority in accordance with the law or when necessary to comply with a legal obligation.`
        : `Para poder diseñar, coordinar y ejecutar determinadas experiencias o servicios, podremos compartir los datos estrictamente necesarios con proveedores y socios comerciales que participen en la operación de los servicios contratados.

Estos terceros pueden incluir, según el tipo de servicio:

• Operadores logísticos y de experiencias.
• Guías, instructores o personal operativo de las actividades.
• Proveedores de transporte o accesos a recintos/instalaciones.
• Establecimientos de hospedaje, alimentos o experiencias complementarias.
• Plataformas de gestión e intermediarios de servicios turísticos o de entretenimiento.

Cuando exista una transferencia de datos, procuraremos compartir únicamente la información indispensable para cumplir con la finalidad correspondiente y exigiremos a los terceros mantener las medidas de seguridad administrativas, técnicas y físicas adecuadas conforme a la ley.

Asimismo, se podrán realizar transferencias sin requerir consentimiento cuando sean requeridas por autoridad competente conforme a derecho o sea necesario para el cumplimiento de una obligación legal.`,
    },
    {
      heading: isEn
        ? "8. Technology Service Providers"
        : "8. Proveedores de servicios tecnológicos",
      content: isEn
        ? `To operate our website rutae.com.mx and manage our digital operations, we may use third-party technology service providers, including web hosting servers, email platforms, data analytics tools, CRM systems, and payment gateways.

These providers will have access to information only to the extent necessary to provide their services to Rutae and subject to confidentiality and data protection commitments.`
        : `Para operar nuestro sitio web rutae.com.mx y gestionar nuestras operaciones digitales, podemos recurrir a terceros prestadores de servicios tecnológicos (servidores de alojamiento web, plataformas de correo electrónico, herramientas de análisis de datos, sistemas CRM y pasarelas de pago).

Estos proveedores tendrán acceso a la información únicamente en la medida necesaria para prestar sus servicios a Rutae y bajo compromisos de confidencialidad y protección de datos.`,
    },
    {
      heading: isEn
        ? "9. Payments and Financial Data"
        : "9. Pagos y datos financieros",
      content: isEn
        ? `When you make a payment related to our services through digital channels, financial and bank card information will be processed directly by authorized electronic payment platforms.

Rutae does not directly store or retain complete credit or debit card numbers on its web servers. We will retain only the accounting information and supporting documents necessary to verify payments, issue invoices, and comply with applicable tax obligations.`
        : `Cuando realices un pago relacionado con nuestros servicios a través de medios digitales, los datos financieros y de tarjetas bancarias serán procesados directamente por las plataformas de pago electrónicas autorizadas.

Rutae no almacena ni conserva directamente números completos de tarjetas de crédito o débito en sus servidores web. Conservaremos únicamente la información contable y comprobantes necesarios para la acreditación de pagos, facturación y cumplimiento fiscal aplicable.`,
    },
    {
      heading: isEn
        ? "10. Cookies and Similar Technologies"
        : "10. Cookies y tecnologías similares",
      content: isEn
        ? `Our website uses cookies, beacons, and similar technologies to facilitate navigation, personalize content, analyze website traffic, and improve your user experience.

These technologies may collect information such as:

• IP address and browser type.
• Operating system and device type.
• Pages visited on the website and time spent on them.
• Links accessed and referral source.

You can configure or disable cookies directly through your web browser settings. Please note that disabling certain cookies may affect the functionality or proper display of some sections of rutae.com.mx.`
        : `Nuestro sitio web utiliza cookies, balizas (beacons) y tecnologías similares para facilitar la navegación, personalizar el contenido, analizar el tráfico del sitio y mejorar tu experiencia como usuario.

Estas tecnologías permiten recopilar información como:

• Dirección IP y tipo de navegador.
• Sistema operativo y tipo de dispositivo.
• Páginas visitadas dentro del sitio y tiempo de permanencia.
• Enlaces consultados y origen de la visita.

Puedes configurar o desactivar el uso de cookies directamente desde la configuración de tu navegador web. Toma en cuenta que la desactivación de ciertas cookies podría afectar la funcionalidad o el correcto despliegue de algunas secciones de rutae.com.mx.`,
    },
    {
      heading: isEn
        ? "11. Retention of Personal Data"
        : "11. Conservación de los datos personales",
      content: isEn
        ? `We will retain your personal data only for as long as necessary to fulfill the purposes for which it was collected and to comply with applicable legal, accounting, tax, and administrative obligations.

Once the applicable legal retention periods or processing purposes have concluded, the information will be deleted, blocked, or anonymized in accordance with current regulations.`
        : `Conservaremos tus datos personales únicamente durante el tiempo que sea necesario para cumplir con las finalidades para las que fueron recabados, así como para cumplir con las obligaciones legales, contables, fiscales y administrativas correspondientes.

Una vez concluidos los plazos legales o la finalidad del tratamiento, la información será eliminada, bloqueada o anonimizada conforme a la normativa vigente.`,
    },
    {
      heading: isEn
        ? "12. Security Measures"
        : "12. Medidas de seguridad",
      content: isEn
        ? `Rutae implements and maintains administrative, technical, and physical security measures designed to protect your personal data against damage, loss, alteration, destruction, unauthorized use, access, or processing.

Access to personal information is restricted exclusively to authorized personnel and collaborators who need such information to perform their duties in relation to the purposes described in this Privacy Policy.`
        : `Rutae implementa y mantiene medidas de seguridad administrativas, técnicas y físicas diseñadas para proteger tus datos personales contra daño, pérdida, alteración, destrucción, uso, acceso o tratamiento no autorizado.

El acceso a la información personal está restringido exclusivamente al personal y colaboradores autorizados que requieran conocerla para desempeñar sus funciones relativas a las finalidades señaladas.`,
    },
    {
      heading: isEn
        ? "13. ARCO Rights (Access, Rectification, Cancellation, and Opposition)"
        : "13. Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)",
      content: isEn
        ? `As the data subject, you have the right to exercise your ARCO rights under applicable legislation:

• Access: Know what personal data we have on record, how we use it, and the conditions governing its use.
• Rectification: Request corrections to your personal information if it is outdated, inaccurate, or incomplete.
• Cancellation: Request the deletion of your data from our records when you believe it is not being used in accordance with applicable legal principles and duties.
• Opposition: Object to the use of your personal data for specific purposes (for example, marketing purposes).

To exercise any of your ARCO rights, you must send a formal request to hola@rutae.com.mx.

Your request must include:

1. The data subject's full name and a means of contact for receiving the response (email address).
2. An official identification document proving the identity of the data subject or legal representation.
3. A clear and precise description of the personal data regarding which you wish to exercise your ARCO rights.
4. Any additional information or documentation that may facilitate locating the data.

We will process and resolve your request within the periods established by the Federal Law on Protection of Personal Data Held by Private Parties.`
        : `Como titular de los datos personales, tienes derecho a ejercer tus derechos ARCO conforme a la legislación aplicable:

• Acceso: Conocer qué datos personales tenemos registrados, para qué los utilizamos y las condiciones de su uso.
• Rectificación: Solicitar la corrección de tu información personal en caso de que esté desactualizada, sea inexacta o esté incompleta.
• Cancelación: Solicitar la eliminación de tus datos de nuestros registros cuando consideres que no están siendo utilizados conforme a los principios y deberes legales.
• Oposición: Oponerte al uso de tus datos personales para finalidades específicas (por ejemplo, fines mercadotécnicos).

Para ejercer cualquiera de los derechos ARCO, deberás enviar una solicitud formal al correo electrónico: hola@rutae.com.mx.

La solicitud deberá incluir:

1. Nombre completo del titular y medio de contacto para notificar la respuesta (correo electrónico).
2. Documento de identificación oficial que acredite la identidad del titular o la representación legal.
3. Descripción clara y precisa de los datos personales respecto de los cuales se busca ejercer alguno de los derechos ARCO.
4. Cualquier elemento o documento que facilite la localización de los datos.

Atenderemos y resolveremos tu solicitud conforme a los plazos establecidos por la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.`,
    },
    {
      heading: isEn
        ? "14. Revocation of Consent"
        : "14. Revocación del consentimiento",
      content: isEn
        ? `You may revoke your consent to the processing of your personal data at any time by sending an email to hola@rutae.com.mx.

Please note that revocation of consent does not have retroactive effects and that, in certain cases, we may not be able to immediately stop processing your data if a legal or contractual obligation requires us to retain the information.`
        : `Puedes revocar en cualquier momento el consentimiento que nos hayas otorgado para el tratamiento de tus datos personales enviando un correo a hola@rutae.com.mx.

Es importante considerar que la revocación del consentimiento no tiene efectos retroactivos y que en ciertos casos no podremos concluir el tratamiento de forma inmediata si existe alguna obligación legal o contractual que nos exija conservar la información.`,
    },
    {
      heading: isEn
        ? "15. Limitation of Use or Disclosure"
        : "15. Limitación del uso o divulgación",
      content: isEn
        ? `If you wish to limit the use or disclosure of your personal data to stop receiving advertising, promotional notices, or email newsletters, you may send your request to hola@rutae.com.mx or use the unsubscribe link included at the bottom of the informational emails we send you.`
        : `Si deseas limitar el uso o divulgación de tus datos personales para dejar de recibir publicidad, avisos promocionales o boletines por correo electrónico, puedes enviarnos tu solicitud a hola@rutae.com.mx o hacer uso del enlace de cancelación de suscripción incluido en la parte inferior de los correos electrónicos informativos que te enviemos.`,
    },
    {
      heading: isEn
        ? "16. Protection of Minors"
        : "16. Protección de menores de edad",
      content: isEn
        ? `The services offered through our website are not directly or independently intended for minors.

In cases where personal data of minors is collected for the logistics or booking of an experience requested by a parent, guardian, or legal representative, such information will be treated with strict confidentiality and used exclusively for the purposes of the contracted service.`
        : `Los servicios ofertados a través de nuestro sitio web no están dirigidos de manera directa e independiente a menores de edad.

En los casos en que se recaben datos de menores para la logística o contratación de una experiencia solicitada por un padre, madre, tutor o representante legal, dicha información será tratada con estricta confidencialidad y únicamente para las finalidades del servicio contratado.`,
    },
    {
      heading: isEn
        ? "17. Changes to This Privacy Policy"
        : "17. Modificaciones a esta Política de Privacidad",
      content: isEn
        ? `Rutae reserves the right to modify or update this Privacy Policy at any time to address legislative or case law developments, internal policies, or new requirements for the provision of our services.

Any changes or updates will remain available for consultation on our website: https://rutae.com.mx/.`
        : `Rutae se reserva el derecho de efectuar en cualquier momento modificaciones o actualizaciones a la presente Política de Privacidad para la atención de novedades legislativas, jurisprudenciales, políticas internas o nuevos requerimientos para la prestación de nuestros servicios.

Cualquier cambio o actualización estará disponible para su consulta permanente en el sitio web: https://rutae.com.mx/.`,
    },
    {
      heading: isEn
        ? "18. Consent"
        : "18. Consentimiento",
      content: isEn
        ? `By browsing our website, submitting contact forms, requesting quotations, or purchasing services offered by Rutae, you acknowledge that you have read and understood this Privacy Policy and express your agreement with the terms and conditions established herein.`
        : `Al navegar en nuestro sitio web, enviar formularios de contacto, solicitar cotizaciones o contratar los servicios ofrecidos por Rutae, reconoces haber leído y comprendido la presente Política de Privacidad y manifiestas tu conformidad con los términos y condiciones aquí establecidos.`,
    },
    {
      heading: isEn
        ? "19. Contact Information"
        : "19. Medios de contacto",
      content: isEn
        ? `If you have questions, comments, or wish to exercise your rights regarding the protection of your personal data, you may contact the responsible department at:

Rutae

• Address: Concha de Villareal 8, San Simón, Benito Juárez, 03660 Mexico City, CDMX
• Email: hola@rutae.com.mx
• Phone: +52 1 55 5440 9456
• Website: rutae.com.mx`
        : `Si tienes dudas, comentarios o deseas ejercer tus derechos relacionados con la protección de tus datos personales, puedes contactar al área responsable en:

Rutae

• Dirección: Concha de Villareal 8, San Simón, Benito Juárez, 03660 Ciudad de México, CDMX
• Correo electrónico: hola@rutae.com.mx
• Teléfono: +52 1 55 5440 9456
• Sitio web: rutae.com.mx`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Privacy Policy" : "Política de privacidad"}
      sections={sections}
    />
  );
}
