
"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function Terminos() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn
        ? "Terms and Conditions"
        : "Términos y condiciones",
      content: isEn
        ? `Last updated: October 2026

Welcome to Rutae. By accessing, browsing, or using our website rutae.com.mx, as well as requesting, booking, or contracting any of our tourism and entertainment services, you accept these Terms and Conditions.

We recommend that you read them carefully before making any request, reservation, or purchase.`
        : `Última actualización: Octubre de 2026

Bienvenido a Rutae. Al acceder, navegar o utilizar nuestro sitio web rutae.com.mx, así como al solicitar, reservar o contratar cualquiera de nuestros servicios turísticos y de entretenimiento, aceptas los presentes Términos y Condiciones.

Te recomendamos leerlos detenidamente antes de realizar cualquier solicitud, reservación o contratación.`,
    },
    {
      heading: isEn
        ? "1. General Information"
        : "1. Información general",
      content: isEn
        ? `Rutae offers services related to the planning, design, coordination, and commercialization of experiences, trips, and tourism or entertainment activities.

The services we may offer include:

• Design of personalized itineraries.
• Cultural, themed, and tourism experiences.
• Visits to historical and archaeological sites.
• Ecotourism and adventure activities.
• Beach experiences and water activities.
• Gastronomic experiences.
• Wine routes and tastings.
• Artistic experiences and cultural events.
• Urban and entertainment activities.
• Logistical coordination of tourism services and personalized experiences.

The availability and characteristics of each service will depend on the experience, destination, date, participating providers, and specific contracting conditions.`
        : `Rutae ofrece servicios relacionados con la planeación, diseño, coordinación y comercialización de experiencias, viajes y actividades turísticas o de entretenimiento.

Entre los servicios que podemos ofrecer se encuentran:

• Diseño de itinerarios personalizados.
• Experiencias culturales, temáticas y turísticas.
• Visitas a sitios históricos y arqueológicos.
• Actividades de ecoturismo y aventura.
• Experiencias de playa y actividades acuáticas.
• Experiencias gastronómicas.
• Rutas de vino y catas.
• Experiencias artísticas y eventos culturales.
• Actividades urbanas y de entretenimiento.
• Coordinación logística de servicios turísticos y experiencias personalizadas.

La disponibilidad y características de cada servicio dependerán de la experiencia, destino, fecha, proveedores participantes y condiciones específicas de la contratación.`,
    },
    {
      heading: isEn
        ? "2. Acceptance of Terms and Conditions"
        : "2. Aceptación de los Términos y Condiciones",
      content: isEn
        ? `By using this website or contracting any of our services, you declare that:

• You have read and understood these Terms and Conditions.
• You agree to be fully bound by them.
• You provide truthful, accurate, and updated information.
• You have full legal capacity to contract the requested services.
• If contracting on behalf of third parties or a group of travelers/participants, you have obtained the corresponding prior legal authorization.

If you do not agree with any of these terms, you must refrain from using the website or contracting our services.`
        : `Al utilizar este sitio web o contratar cualquiera de nuestros servicios, declaras que:

• Has leído y comprendido estos Términos y Condiciones.
• Aceptas quedar sujeto a ellos en su totalidad.
• Proporcionas información verdadera, exacta y actualizada.
• Tienes plena capacidad legal para contratar los servicios solicitados.
• En caso de realizar una contratación en nombre de terceros o de un grupo de viajeros/participantes, cuentas con la autorización legal previa correspondiente.

Si no estás de acuerdo con alguno de estos términos, deberás abstenerte de utilizar el sitio o contratar nuestros servicios.`,
    },
    {
      heading: isEn
        ? "3. Website Information"
        : "3. Información del sitio web",
      content: isEn
        ? `We strive to ensure that the information published on our website rutae.com.mx is clear, up to date, and accurate.

However, photographs, descriptions, schedules, prices, availability, and characteristics of certain experiences may be subject to change due to operational, weather-related, seasonal, provider availability, or other circumstances beyond our control.

The information displayed on the website is for guidance and informational purposes and does not necessarily constitute definitive reservation confirmation. A booking will be considered confirmed only when Rutae expressly issues and communicates the corresponding confirmation.`
        : `Procuramos que la información publicada en nuestro sitio web rutae.com.mx sea clara, actualizada y precisa.

Sin embargo, las fotografías, descripciones, horarios, precios, disponibilidad y características de determinadas experiencias pueden estar sujetas a cambios debido a condiciones operativas, climáticas, de temporada, disponibilidad de proveedores u otras circunstancias ajenas a nuestro control.

La información mostrada en el sitio web tiene carácter orientativo e informativo y no constituye necesariamente una confirmación definitiva de reserva. La contratación se considerará confirmada únicamente cuando Rutae emita y comunique expresamente la confirmación correspondiente.`,
    },
    {
      heading: isEn
        ? "4. Quotations"
        : "4. Cotizaciones",
      content: isEn
        ? `Requests submitted through the website, email, telephone, or other contact channels may result in a personalized quotation.

Quotations will depend on factors such as:

• Number of participants or travelers.
• Scheduled dates for the experience or trip.
• Destination or venue.
• Type of experience or package selected.
• Availability.
• Included services and additional services requested.
• Participating providers.
• High/low season.
• Transportation, accommodation, admission, or other service conditions.

A quotation does not, by itself, constitute a confirmed reservation. The prices and conditions stated in a quotation will remain valid for the period indicated therein. If no specific validity period is stated, they will be subject to availability and may change before formal reservation confirmation.`
        : `Las solicitudes realizadas a través del sitio web, correo electrónico, teléfono u otros medios de contacto podrán generar una cotización personalizada.

Las cotizaciones dependerán de factores como:

• Número de participantes o viajeros.
• Fechas programadas para la experiencia o viaje.
• Destino o sede.
• Tipo de experiencia o paquete seleccionado.
• Disponibilidad.
• Servicios incluidos y adicionales solicitados.
• Proveedores participantes.
• Temporada alta/baja.
• Condiciones de transporte, hospedaje, accesos u otros servicios.

Una cotización no constituye por sí misma una reservación confirmada. Los precios y condiciones indicados en una cotización tendrán la vigencia señalada en la misma. Si no se indica una vigencia específica, estarán sujetos a disponibilidad y podrán modificarse antes de la confirmación formal de la reserva.`,
    },
    {
      heading: isEn
        ? "5. Reservations"
        : "5. Reservaciones",
      content: isEn
        ? `A reservation will be considered confirmed once the customer has expressly fulfilled the conditions indicated in the quotation or confirmation document.

Depending on the service, the following may be required:

• Full payment for the service.
• An advance payment or security deposit.
• Confirmation of participants' identification information.
• Express acceptance of the particular conditions of the experience.
• Compliance with specific requirements established by final service providers.

Submitting a request through forms or email does not guarantee the reservation of a place or date until timely confirmation and receipt of payment.`
        : `Una reservación se considerará confirmada una vez que el cliente haya cumplido expresamente con las condiciones indicadas en la cotización o comprobante de confirmación.

Dependiendo del servicio, se podrá requerir:

• El pago total del servicio.
• El pago de un anticipo o depósito de garantía.
• La confirmación de datos de identificación de los participantes.
• La aceptación expresa de las condiciones particulares de la experiencia.
• El cumplimiento de requisitos específicos establecidos por proveedores finales.

El envío de una solicitud mediante formularios o correo electrónico no garantiza la reserva del cupo o fecha hasta su oportuna confirmación e ingreso de pago.`,
    },
    {
      heading: isEn
        ? "6. Prices and Payments"
        : "6. Precios y pagos",
      content: isEn
        ? `Prices for our services will be indicated in the quotation, service page, or corresponding contracting channel.

Prices may vary depending on the date, availability, number of participants, season, and conditions of the providers involved.

When an experience requires advance payment, the validity of the reservation will be subject to receipt and validation of the corresponding payment by Rutae's finance department.

The customer is responsible for providing accurate information to process payment and for keeping payment receipts. When payment is processed through external payment gateways, the terms and conditions of the corresponding payment platform will also apply.`
        : `Los precios de nuestros servicios se indicarán en la cotización, página del servicio o medio de contratación correspondiente.

Los precios pueden variar dependiendo de la fecha, disponibilidad, número de participantes, temporada y condiciones de los proveedores involucrados.

Cuando una experiencia requiera pago anticipado, la validez de la reservación quedará sujeta a la recepción y validación del pago correspondiente por parte del departamento financiero de Rutae.

El cliente es responsable de proporcionar información correcta para procesar el pago y de conservar sus comprobantes. Cuando el pago sea procesado mediante pasarelas externas, se aplicarán también los términos y condiciones de dicha plataforma de pago.`,
    },
    {
      heading: isEn
        ? "7. Included and Excluded Services"
        : "7. Servicios incluidos y no incluidos",
      content: isEn
        ? `Each experience or itinerary will have specific details regarding included services. The customer must carefully review the proposal or quotation before confirming the purchase.

Unless expressly stated in the written confirmation, the following expenses are considered NOT included:

• Personal expenses of any kind.
• Tips for guides, drivers, or service personnel.
• Food and beverages not explicitly specified in the program.
• Admission tickets to attractions, venues, or additional activities not listed.
• Additional services requested after contracting.
• Expenses resulting from itinerary modifications requested by the customer.
• Additional costs caused by delays, cancellations, or failures attributable to the customer.`
        : `Cada experiencia o itinerario contará con especificaciones particulares respecto de los servicios incluidos. El cliente debe revisar detalladamente la propuesta o cotización antes de confirmar la contratación.

Salvo que se indique de manera explícita en la confirmación por escrito, se entienden como gastos NO incluidos:

• Gastos personales de cualquier índole.
• Propinas para guías, chóferes o personal de servicio.
• Alimentos y bebidas no especificados explícitamente en el programa.
• Entradas a atracciones, recintos o actividades adicionales no listadas.
• Servicios adicionales solicitados con posterioridad a la contratación.
• Gastos derivados de modificaciones al itinerario solicitadas por el cliente.
• Costos adicionales ocasionados por retrasos, cancelaciones o faltas atribuibles al cliente.`,
    },
    {
      heading: isEn
        ? "8. Changes Requested by the Customer"
        : "8. Cambios solicitados por el cliente",
      content: isEn
        ? `The customer may request modifications or changes to their reservation or scheduled itinerary.

The feasibility of making such changes will depend on technical and operational availability and the policies of the providers involved. Any change may result in additional costs, penalties, or fare differences that must be paid in full by the customer before the service is provided.`
        : `El cliente podrá solicitar modificaciones o cambios en su reservación o itinerario programado.

La factibilidad de aplicar dichos cambios estará sujeta a la disponibilidad técnica, operativa y a las políticas de los proveedores involucrados. Cualquier cambio puede generar costos adicionales, penalizaciones o diferencias de tarifa que deberán ser cubiertos en su totalidad por el cliente antes de la prestación del servicio.`,
    },
    {
      heading: isEn
        ? "9. Cancellations by the Customer"
        : "9. Cancelaciones por parte del cliente",
      content: isEn
        ? `Applicable cancellation conditions and charges will depend on the type of service contracted and the terms of the providers involved.

When confirming the reservation, the specific cancellation, refund, or rescheduling conditions will be communicated. If cancellation generates penalties or non-refundable expenses charged by third parties (hotels, transportation companies, parks, etc.), such amounts will be deducted from any amount that may be eligible for a refund.

All cancellation requests must be submitted in writing to hola@rutae.com.mx.`
        : `Las condiciones y cargos aplicables por cancelación dependerán del tipo de servicio contratado y de los términos de los proveedores involucrados.

Al momento de confirmar la reserva, se informarán las condiciones específicas de cancelación, reembolso o reprogramación. Si la cancelación genera penalizaciones o gastos no reembolsables por parte de terceros (hoteles, transportistas, parques, etc.), dichos montos se descontarán del importe que pudiera corresponder a devolución.

Toda solicitud de cancelación deberá enviarse por escrito al correo electrónico: hola@rutae.com.mx.`,
    },
    {
      heading: isEn
        ? "10. Refunds"
        : "10. Reembolsos",
      content: isEn
        ? `When a refund is applicable, it will be processed according to the reservation conditions and the policies of any external providers involved.

Not all tourism or entertainment services are refundable. Refund processing times will depend on the payment method used, payment gateways, and the operational processing times of financial institutions.

Banking or transaction fees generated by the payment or refund will not be refundable unless otherwise required by law.`
        : `Cuando resulte procedente un reembolso, este se tramitará conforme a las condiciones de la reservación y a las políticas de los proveedores externos que intervengan.

No todos los servicios turísticos o de entretenimiento son reembolsables. Los tiempos de procesamiento del reembolso dependerán del medio de pago utilizado, pasarelas y tiempos operativos de las instituciones financieras.

Las comisiones bancarias o transaccionales generadas por el pago o devolución no serán reembolsables salvo disposición legal en contrario.`,
    },
    {
      heading: isEn
        ? "11. Cancellations or Changes by Rutae"
        : "11. Cancelaciones o cambios por parte de Rutae",
      content: isEn
        ? `In extraordinary circumstances or cases of force majeure, Rutae or its operational providers may modify, reschedule, or cancel an experience.

This may occur due to:

• Adverse weather conditions or meteorological risks.
• Natural phenomena or environmental emergencies.
• Local or national security situations.
• Unexpected closures of tourist sites, venues, or roads.
• Unforeseeable technical or operational failures.
• Circumstances of force majeure or unforeseen events.

In these cases, the customer will be informed promptly, and rescheduling the service or replacing it with an alternative of similar value will be prioritized.

In the event of definitive cancellation without a viable alternative, the corresponding refund criteria will apply according to the service conditions.`
        : `En circunstancias extraordinarias o de fuerza mayor, Rutae o los proveedores operativos podrán modificar, reprogramar o cancelar una experiencia.

Esto puede ocurrir debido a:

• Condiciones climáticas adversas o riesgos meteorológicos.
• Fenómenos naturales o contingencias ambientales.
• Situaciones de seguridad local o nacional.
• Cierres imprevistos de sitios turísticos, recintos o carreteras.
• Fallas técnicas u operativas no previsibles.
• Circunstancias de fuerza mayor o caso fortuito.

En estos casos, se informará oportunamente al cliente y se priorizará la reprogramación del servicio o la sustitución por una alternativa de valor similar.

En caso de cancelación definitiva sin alternativa viable, se aplicarán los criterios de reembolso correspondientes conforme a las condiciones del servicio.`,
    },
    {
      heading: isEn
        ? "12. External Providers"
        : "12. Proveedores externos",
      content: isEn
        ? `For the comprehensive provision of certain experiences, Rutae acts as an intermediary or coordinator with specialized external providers, such as hotels, restaurants, transportation companies, local guides, theme parks, and adventure operators.

These third parties have their own service terms, internal regulations, and security measures, which participants must comply with throughout the experience.`
        : `Para la prestación integral de ciertas experiencias, Rutae actúa como intermediario o coordinador frente a proveedores externos especializados (como hoteles, restaurantes, transportistas, guías locales, parques temáticos y operadores de aventura).

Dichos terceros cuentan con sus propios términos de servicio, reglamentos internos y medidas de seguridad, los cuales deben ser acatados por los participantes durante el desarrollo de la experiencia.`,
    },
    {
      heading: isEn
        ? "13. Traveler or User Responsibilities"
        : "13. Responsabilidad del viajero o usuario",
      content: isEn
        ? `The user or customer agrees to:

• Provide truthful, accurate, and complete information for managing their reservation.
• Arrive on time at the established meeting points and schedules.
• Carry the required official documentation throughout the journey or experience.
• Follow the recommendations and instructions of the responsible personnel, guides, and instructors at all times.
• Respect the rules of conduct, facilities, and heritage of the areas or sites visited.
• Promptly notify any medical condition or special requirement.

Failure to arrive on time, lack of required documentation, or failure to follow safety regulations may result in the loss of the activity without entitlement to compensation or a refund.`
        : `El usuario o cliente se compromete a:

• Proporcionar información verídica, exacta y completa para la gestión de su reserva.
• Presentarse con puntualidad en los puntos de encuentro y horarios establecidos.
• Portar la documentación oficial requerida durante todo el trayecto o experiencia.
• Seguir en todo momento las recomendaciones e instrucciones del personal a cargo, guías e instructores.
• Respetar las normas de conducta, instalaciones y patrimonio de las zonas o sitios visitados.
• Notificar con oportunidad cualquier condición médica o requerimiento especial.

La falta de puntualidad, la ausencia de documentación requerida o la inobservancia de las normas de seguridad pueden resultar en la pérdida de la actividad sin derecho a compensación o reembolso.`,
    },
    {
      heading: isEn
        ? "14. Travel Documentation and Requirements"
        : "14. Documentación y requisitos de viaje",
      content: isEn
        ? `It is the participant's sole responsibility to have valid official documentation (official identification, passports, visas, permits, or health certificates) required by the authorities for participating in the experience or making the journey.

Rutae may provide general guidance regarding these requirements but will not assume responsibility for denied entry or boarding resulting from the customer's failure to comply with them.`
        : `Es responsabilidad exclusiva del participante contar con la documentación oficial vigente (identificación oficial, pasaportes, visas, permisos o certificados sanitarios) que sea exigida por las autoridades para la realización de la experiencia o traslado.

Rutae podrá brindar orientación general sobre los requisitos, pero no asumirá responsabilidad por la denegación de accesos o abordajes derivados del incumplimiento de requisitos por parte del cliente.`,
    },
    {
      heading: isEn
        ? "15. Adventure and Physical Activities"
        : "15. Actividades de aventura y actividades físicas",
      content: isEn
        ? `Certain experiences may involve sports, hiking, water activities, or adventure activities that carry inherent risks.

By participating in these activities, the customer declares that they are in suitable physical and health conditions and agrees to strictly comply with the use of protective equipment and safety protocols.

Rutae or the responsible operator may restrict a user's participation if it is determined that their condition compromises their own safety or that of the group.`
        : `Ciertas experiencias pueden involucrar la práctica de deportes, caminatas, actividades acuáticas o de aventura que conllevan un riesgo inherente.

Al participar en estas actividades, el cliente declara encontrarse en condiciones físicas y de salud adecuadas para su desarrollo y se compromete a cumplir rigurosamente con el uso del equipo de protección y con los protocolos de seguridad.

Rutae o el operador a cargo podrán restringir la participación de un usuario si se determina que su condición compromete su seguridad o la del grupo.`,
    },
    {
      heading: isEn
        ? "16. Personal Belongings"
        : "16. Pertenencias personales",
      content: isEn
        ? `The customer is responsible for the care and custody of their personal belongings, electronic devices, luggage, and valuables during the provision of services or transportation.

Rutae is not responsible for loss, theft, forgotten items, or damage to users' personal belongings during activities, except when there is direct liability attributable to proven gross negligence in accordance with applicable legislation.`
        : `El cliente es responsable del cuidado y custodia de sus pertenencias personales, dispositivos electrónicos, equipaje y objetos de valor durante la realización de los servicios o traslados.

Rutae no se hace responsable por extravíos, robos, olvidos o daños en los objetos personales de los usuarios durante el desarrollo de las actividades, salvo cuando exista responsabilidad directa imputable por negligencia grave comprobada conforme a la legislación aplicable.`,
    },
    {
      heading: isEn
        ? "17. Force Majeure and Unforeseen Events"
        : "17. Fuerza mayor y caso fortuito",
      content: isEn
        ? `Rutae will not be responsible for failure or delay in fulfilling its contractual obligations when caused by events beyond its reasonable control, such as natural disasters, severe weather events, strikes, road blockades, health emergencies, acts of authorities, or widespread failures in transportation networks and public services.`
        : `Rutae no será responsable del incumplimiento o retraso en las obligaciones contraídas cuando este sea causado por eventos fuera de su control razonable, tales como desastres naturales, eventos meteorológicos graves, huelgas, bloqueos viales, emergencias sanitarias, actos de autoridades o fallas generales en redes de transporte y servicios públicos.`,
    },
    {
      heading: isEn
        ? "18. Intellectual Property"
        : "18. Propiedad intelectual",
      content: isEn
        ? `All visual and textual content, trademarks, logos, graphic elements, website design, photographs, and source code of rutae.com.mx are the exclusive property of Rutae or are used under the appropriate license.

The reproduction, copying, distribution, or commercialization of any website element without prior written authorization from Rutae is strictly prohibited.`
        : `Todo el contenido visual, textual, marcas, logotipos, elementos gráficos, diseño del sitio, fotografías y código fuente de rutae.com.mx son propiedad exclusiva de Rutae o cuentan con la debida licencia de uso.

Queda estrictamente prohibida la reproducción, copia, distribución o comercialización de cualquier elemento del sitio web sin la autorización previa y por escrito de Rutae.`,
    },
    {
      heading: isEn
        ? "19. Proper Use of the Website"
        : "19. Uso adecuado del sitio web",
      content: isEn
        ? `The user agrees to use the website in accordance with the law and moral standards.

Introducing viruses, carrying out cyberattacks, extracting large amounts of data through scraping, or using forms to submit false, misleading, or spam information is prohibited.

Rutae reserves the right to restrict or block website access to any user who misuses the platform.`
        : `El usuario se obliga a utilizar el sitio web de conformidad con la ley y la moral.

Queda prohibido ingresar virus, realizar ataques cibernéticos, extraer datos masivos mediante scraping, o utilizar los formularios para el envío de información falsa, engañosa o spam.

Rutae se reserva el derecho de restringir o bloquear el acceso al sitio a cualquier usuario que haga un uso indebido de la plataforma.`,
    },
    {
      heading: isEn
        ? "20. Third-Party Links"
        : "20. Enlaces a terceros",
      content: isEn
        ? `Our website may contain links to pages or platforms operated by third parties.

Rutae has no control over the content, terms, or privacy policies of these external websites. Therefore, accessing them is the responsibility of the user.`
        : `Nuestro sitio web puede contener enlaces hacia páginas o plataformas operadas por terceros.

Rutae no ejerce control sobre los contenidos, términos o políticas de privacidad de dichos sitios externos, por lo que el acceso a los mismos queda bajo la responsabilidad del usuario.`,
    },
    {
      heading: isEn
        ? "21. Personal Data Protection"
        : "21. Protección de datos personales",
      content: isEn
        ? `The collection and processing of your personal data through the website or during the contracting of our services are governed by the provisions of our Privacy Policy.`
        : `La recolección y tratamiento de tus datos personales a través del sitio web o durante la contratación de nuestros servicios se rige por lo dispuesto en nuestra Política de Privacidad.`,
    },
    {
      heading: isEn
        ? "22. Communications"
        : "22. Comunicaciones",
      content: isEn
        ? `All formal communications related to quotations, clarifications, reservations, changes, or cancellations must be made in writing through hola@rutae.com.mx or through the official channels indicated on the website.

The customer is responsible for keeping their contact information up to date to receive notifications regarding their contracted services.`
        : `Toda comunicación formal relacionada con cotizaciones, aclaraciones, reservaciones, cambios o cancelaciones deberá realizarse por escrito a través del correo electrónico hola@rutae.com.mx o mediante los canales oficiales señalados en el sitio.

Es responsabilidad del cliente mantener sus datos de contacto actualizados para recibir notificaciones sobre sus servicios contratados.`,
    },
    {
      heading: isEn
        ? "23. Changes to Terms and Conditions"
        : "23. Modificaciones de los Términos y Condiciones",
      content: isEn
        ? `Rutae reserves the right to update or modify these Terms and Conditions at any time without prior notice to adapt them to legislative or case law developments or changes in commercial operations.

The updated version will always be available on rutae.com.mx.

Modifications will not affect the conditions of previously confirmed services, except where required by law or due to force majeure.`
        : `Rutae se reserva el derecho de actualizar o modificar estos Términos y Condiciones en cualquier momento sin previo aviso para adaptarlos a novedades legislativas, jurisprudenciales o de operación comercial.

La versión actualizada estará siempre disponible en el sitio web rutae.com.mx.

Las modificaciones no afectarán las condiciones de servicios que hayan sido previamente confirmados, salvo por disposiciones legales o causas de fuerza mayor.`,
    },
    {
      heading: isEn
        ? "24. Applicable Law and Jurisdiction"
        : "24. Legislación aplicable y jurisdicción",
      content: isEn
        ? `These Terms and Conditions are governed by and interpreted in accordance with the laws in force in the United Mexican States.

For the resolution of any dispute arising from the use of the website or the provision of our services, the parties expressly agree to submit to the jurisdiction of the competent courts in Mexico City, waiving any other jurisdiction that may correspond to them based on their present or future domiciles.`
        : `Los presentes Términos y Condiciones se rigen e interpretan conforme a las leyes vigentes de los Estados Unidos Mexicanos.

Para la solución de cualquier controversia derivada del uso del sitio web o de la prestación de nuestros servicios, las partes acuerdan someterse expresamente a la jurisdicción de los tribunales competentes en la Ciudad de México, renunciando a cualquier otro fuero que por razón de sus domicilios presentes o futuros pudiera corresponderles.`,
    },
    {
      heading: isEn
        ? "25. Contact Information"
        : "25. Datos de contacto",
      content: isEn
        ? `For any questions, clarifications, or comments related to these Terms and Conditions, you may contact us:

Rutae

• Address: Concha de Villareal 8, San Simón, Benito Juárez, 03660 Mexico City, CDMX
• Email: hola@rutae.com.mx
• Phone: +52 1 55 5440 9456
• Website: rutae.com.mx`
        : `Para cualquier duda, aclaración o comentario relacionado con los presentes Términos y Condiciones, puedes ponerte en contacto con nosotros:

Rutae

• Dirección: Concha de Villareal 8, San Simón, Benito Juárez, 03660 Ciudad de México, CDMX
• Correo electrónico: hola@rutae.com.mx
• Teléfono: +52 1 55 5440 9456
• Sitio web: rutae.com.mx`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Terms and Conditions" : "Términos y condiciones"}
      sections={sections}
    />
  );
}
