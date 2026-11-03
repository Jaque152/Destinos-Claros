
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
        : "Términos y Condiciones",
      content: isEn
        ? `Effective date: October 2026`
        : `Fecha de vigencia: Octubre 2026`,
    },
    {
      heading: isEn
        ? "Section 1. Who Provides the Service"
        : "Sección 1. Quién presta el servicio",
      content: isEn
        ? `At Rutae, located at Concha De Villareal 8, San Simón, Benito Juárez, 03660 Mexico City, CDMX, website https://rutae.com.mx, email hola@rutae.com.mx, and telephone +52 1 55 5440 9456, we make these Terms and Conditions available to users and customers to regulate access to the website, requests for information, reservations, and the contracting of gastronomic and cultural experiences in Mexico.

By browsing https://rutae.com.mx, submitting a form, requesting an experience, paying for a reservation, or participating in any of our activities, you accept these Terms and Conditions.`
        : `En Rutae, con domicilio en Concha De Villareal 8, San Simón, Benito Juárez, 03660 Ciudad De México, CDMX, sitio https://rutae.com.mx, correo hola@rutae.com.mx y teléfono +52 1 55 5440 9456, ponemos a disposición de las personas usuarias y clientes estos Términos y Condiciones para regular el acceso al sitio, la solicitud de información, las reservaciones y la contratación de experiencias gastronómicas y culturales en México.

Al navegar en https://rutae.com.mx, enviar un formulario, solicitar una experiencia, pagar una reservación o participar en cualquiera de nuestras actividades, aceptas estos Términos y Condiciones.`,
    },
    {
      heading: isEn
        ? "Section 2. What We Offer"
        : "Sección 2. Qué ofrecemos",
      content: isEn
        ? `We offer gastronomic and cultural experiences in Mexico, including tours, workshops, routes, market visits, gatherings with traditional cooks, producers, host communities, and other activities related to the country's culinary and cultural heritage.

Some experiences last one day, while others include additional components such as accommodation, transportation, tastings, visits with producers, or complementary activities, according to the applicable experience listing or the personalized proposal confirmed for each reservation.`
        : `Ofrecemos experiencias gastronómicas y culturales en México, incluyendo recorridos, talleres, rutas, visitas a mercados, convivencias con cocineras tradicionales, productores, comunidades anfitrionas y otras actividades relacionadas con el patrimonio culinario y cultural del país.

Algunas experiencias son de un día y otras incluyen componentes adicionales, como hospedaje, transporte, degustaciones, recorridos con productores o actividades complementarias, según la ficha aplicable o la propuesta personalizada confirmada para cada reservación.`,
    },
    {
      heading: isEn
        ? "Section 3. Availability and Capacity"
        : "Sección 3. Disponibilidad y cupo",
      content: isEn
        ? `All experiences are subject to availability, season, limited capacity, weather conditions, safety conditions, local operations, and final confirmation.

The mere publication of an experience on the website does not automatically guarantee availability for a specific date.

We may modify, reschedule, adjust, or even partially or completely cancel an experience when necessary to protect participants' safety, respect community conditions, address operational restrictions, or respond to reasonable circumstances beyond our control.`
        : `Todas las experiencias están sujetas a disponibilidad, temporada, cupo limitado, condiciones climatológicas, condiciones de seguridad, operación local y confirmación final.

La sola publicación de una experiencia en el sitio no garantiza disponibilidad automática para una fecha determinada.

Podremos modificar, reprogramar, ajustar o incluso cancelar total o parcialmente una experiencia cuando ello sea necesario para proteger la seguridad de las personas participantes, respetar condiciones comunitarias, atender restricciones operativas o responder a causas ajenas razonables.`,
    },
    {
      heading: isEn
        ? "Section 4. Reservations"
        : "Sección 4. Reservaciones",
      content: isEn
        ? `Reservations may be requested through the website, forms, email, or enabled customer service channels.

A reservation is only considered confirmed when Rutae has expressly accepted it and, where applicable, validated the corresponding payment.

Once the reservation is confirmed, we will share by email the available information regarding schedules, meeting points, the general itinerary, recommendations, and other operational details.`
        : `La reservación se solicita a través del sitio, formularios, correo o canales de atención habilitados.

La reservación solo se considera confirmada cuando exista aceptación expresa de Rutae y, en su caso, validación del pago correspondiente.

Una vez confirmada la reservación, compartiremos por correo electrónico la información disponible sobre horarios, puntos de encuentro, itinerario general, recomendaciones y demás detalles operativos.`,
    },
    {
      heading: isEn
        ? "Section 5. Published and Personalized Experiences"
        : "Sección 5. Experiencias publicadas y experiencias personalizadas",
      content: isEn
        ? `Experiences published in the catalog include a description, duration, activity level, region, inclusions, exclusions, and price per person.

This information forms part of the offer displayed at the time of the request, without prejudice to reasonable adjustments due to availability or safety that have been communicated in advance.

We may also design personalized experiences based on destination, dates, group size, budget, interests, and specific characteristics of the request.

In such cases, the contracting of the service will be governed by the personalized proposal we confirm to you and by these Terms and Conditions.`
        : `Las experiencias publicadas en el catálogo cuentan con descripción, duración, nivel, región, inclusiones, exclusiones y precio por persona.

Esa información forma parte de la oferta visible al momento de la solicitud, sin perjuicio de ajustes razonables por disponibilidad o seguridad previamente informados.

También podemos diseñar experiencias personalizadas con base en destino, fechas, tamaño del grupo, presupuesto, intereses y características específicas de la solicitud.

En esos casos, la contratación se regirá por la propuesta personalizada que te confirmemos y por estos Términos y Condiciones.`,
    },
    {
      heading: isEn
        ? "Section 6. Prices and Taxes"
        : "Sección 6. Precios e impuestos",
      content: isEn
        ? `Prices published in the catalog are expressed in Mexican pesos and, according to the experience listings displayed on the website, include VAT and are stated per person.

The applicable total amount must be disclosed before completing payment, according to the configuration of the selected reservation.

For personalized experiences, private groups, or services with special adjustments, the final price may vary depending on the number of participants, season, scope, inclusions, transfers, accommodation, local availability, or other operational conditions.

In such cases, the total amount and its components must be communicated before payment is requested.`
        : `Los precios publicados en el catálogo se expresan en pesos mexicanos y, conforme a las fichas visibles del sitio, se muestran con IVA incluido y por persona.

El importe total aplicable deberá informarse antes de concluir el pago, conforme a la configuración de la reservación seleccionada.

En experiencias personalizadas, grupos privados o servicios con ajustes especiales, el precio final podrá variar según número de participantes, temporada, alcance, inclusiones, traslados, hospedaje, disponibilidad local u otras condiciones operativas.

En esos casos, el monto total y sus componentes deberán informarse antes de solicitar el pago.`,
    },
    {
      heading: isEn
        ? "Section 7. Payment Methods"
        : "Sección 7. Formas de pago",
      content: isEn
        ? `Payment may be made through the methods enabled on the website, including cards or other options managed by the available payment service provider.

Validation, authorization, or rejection of a charge may also depend on the financial institution and the controls of the corresponding payment processor.

Rutae will not be obligated to confirm a reservation or permanently reserve a place until the applicable payment has been correctly received or validated.`
        : `El pago podrá realizarse por los medios habilitados en el sitio, incluyendo tarjeta u otras opciones gestionadas por el proveedor de pago disponible.

La validación, autorización o rechazo del cargo también puede depender de la institución financiera y de los controles del procesador correspondiente.

Rutae no estará obligada a confirmar una reservación ni a apartar definitivamente un lugar mientras el pago aplicable no haya sido recibido o validado correctamente.`,
    },
    {
      heading: isEn
        ? "Section 8. Legal Value of Electronic Communications"
        : "Sección 8. Valor de las comunicaciones electrónicas",
      content: isEn
        ? `Requests, acceptances, confirmations, emails, forms, data messages, receipts, and electronic records related to the reservation or contracting process will have legal effect and may be used as evidence of the transaction, in accordance with applicable commercial legislation in Mexico.`
        : `Las solicitudes, aceptaciones, confirmaciones, correos, formularios, mensajes de datos, comprobantes y registros electrónicos relacionados con la reservación o contratación producirán efectos y podrán utilizarse como evidencia de la operación, conforme a la legislación mercantil aplicable en México.`,
    },
    {
      heading: isEn
        ? "Section 9. What Each Experience Includes and Excludes"
        : "Sección 9. Qué incluye y qué no incluye cada experiencia",
      content: isEn
        ? `Each experience listing or personalized proposal specifies what is included and what is not included.

Users must carefully review this information before booking, as not all services include accommodation, transportation, flights, beverages, personal purchases, tips, insurance, additional consumption, or unspecified services.

If an experience listing does not expressly identify an item as included, it will be understood that such item is not part of the contracted experience.`
        : `Cada ficha o propuesta personalizada indica lo que está incluido y lo que no está incluido.

La persona usuaria debe revisar cuidadosamente esa información antes de reservar, ya que no todos los servicios integran hospedaje, transporte, vuelos, bebidas, compras personales, propinas, seguros, consumos extra o servicios no especificados.

Si una ficha no menciona expresamente un concepto como incluido, se entenderá que no forma parte de la experiencia contratada.`,
    },
    {
      heading: isEn
        ? "Section 10. Reasonable Operational Changes"
        : "Sección 10. Cambios operativos razonables",
      content: isEn
        ? `We may make reasonable adjustments to routes, schedules, meeting points, participating communities, traditional cooks, producers, markets, activities, itinerary sequences, or similar components when justified by operational, weather-related, community, logistical, or safety reasons.

Such adjustments do not constitute a breach of contract when the general nature and value of the contracted experience remain reasonably equivalent.`
        : `Podremos hacer ajustes razonables en rutas, horarios, puntos de encuentro, comunidades participantes, cocineras, productores, mercados, actividades, secuencia del itinerario o componentes similares cuando exista una causa operativa, climatológica, comunitaria, logística o de seguridad que lo justifique.

Estos ajustes no implican incumplimiento cuando la naturaleza y valor general de la experiencia contratada se mantengan de manera razonablemente equivalente.`,
    },
    {
      heading: isEn
        ? "Section 11. Participation, Punctuality, and Conduct"
        : "Sección 11. Participación, puntualidad y conducta",
      content: isEn
        ? `Participants must arrive on time at the designated meeting point and follow the operational, safety, coexistence, and cultural respect instructions communicated before or during the experience.

Participation will not be permitted for individuals who behave aggressively, discriminatorily, disrespectfully toward host communities, or who endanger the group, staff, third parties, or the operation.

In such cases, we may deny or interrupt participation without an obligation to provide an immediate refund, without prejudice to the provisions of the applicable policy.`
        : `Las personas participantes deben presentarse puntualmente en el punto de encuentro indicado y seguir las instrucciones operativas, de seguridad, convivencia y respeto cultural que se comuniquen antes o durante la experiencia.

No se permitirá la participación de personas que actúen de forma agresiva, discriminatoria, irrespetuosa con las comunidades anfitrionas o que pongan en riesgo al grupo, al personal, a terceros o a la operación.

En esos casos podremos negar o interrumpir la participación sin obligación de reembolso inmediato, sin perjuicio de lo que determine la política aplicable.`,
    },
    {
      heading: isEn
        ? "Section 12. Minors"
        : "Sección 12. Menores de edad",
      content: isEn
        ? `If an experience allows minors to participate as part of groups or family reservations, they must be accompanied and supervised by a responsible adult throughout the entire activity.

The person making the reservation will be responsible for informing us in a timely manner about the participation of minors whenever this is relevant to logistical arrangements.

We may establish additional restrictions for reasons related to safety, activity level, consumption, mobility, or the nature of the experience.`
        : `Si una experiencia admite participación de menores de edad dentro de grupos o reservaciones familiares, estos deberán estar acompañados y bajo supervisión de una persona adulta responsable durante toda la actividad.

La persona que realiza la reservación será responsable de informar oportunamente la participación de menores cuando ello resulte relevante para la logística.

Podremos establecer restricciones adicionales por seguridad, nivel de actividad, consumo, movilidad o naturaleza de la experiencia.`,
    },
    {
      heading: isEn
        ? "Section 13. Recommendations and Personal Conditions"
        : "Sección 13. Recomendaciones y condiciones personales",
      content: isEn
        ? `Each participant is responsible for reviewing the experience's prior recommendations and assessing whether they have the appropriate physical, health, dietary, mobility, and personal organizational conditions to attend.

If there are any dietary restrictions, allergies, medical conditions, or specific needs that should be considered, they must be communicated with reasonable advance notice.

The ability to accommodate these requests will depend on operational feasibility, the nature of the experience, and the actual capabilities of the hosts or local service providers.`
        : `Es responsabilidad de cada participante revisar las recomendaciones previas de la experiencia y valorar si cuenta con las condiciones físicas, de salud, alimentación, movilidad y organización personal adecuadas para asistir.

Si existe alguna restricción alimentaria, alergia, condición médica o necesidad específica que deba considerarse, deberá informarse con anticipación razonable.

La atención de estas solicitudes dependerá de la viabilidad operativa, de la naturaleza de la experiencia y de la capacidad real de los anfitriones o prestadores locales.`,
    },
    {
      heading: isEn
        ? "Section 14. Transportation, Accommodation, and Third Parties"
        : "Sección 14. Transporte, hospedaje y terceros",
      content: isEn
        ? `When an experience includes transportation, accommodation, or services provided by local third parties, these components will also be subject to the availability, operational rules, and conditions of the corresponding provider.

Our involvement consists of coordinating or integrating these services into the contracted experience when expressly indicated, but we do not exercise absolute control over the actual operations of each independent third party.`
        : `Cuando una experiencia incluya transporte, hospedaje o servicios prestados por terceros locales, estos componentes estarán sujetos además a la disponibilidad, reglas operativas y condiciones del prestador correspondiente.

Nuestra intervención consiste en coordinar o integrar dichos servicios dentro de la experiencia contratada cuando así se indique, pero no asumimos control absoluto sobre la operación material de cada tercero independiente.`,
    },
    {
      heading: isEn
        ? "Section 15. Cancellations, Rescheduling, and Refunds"
        : "Sección 15. Cancelaciones, reprogramaciones y reembolsos",
      content: isEn
        ? `The specific rules regarding cancellations, rescheduling, no-shows, returns, and refunds are established in the current Cancellation and Refund Policy.

That document forms a complementary part of these Terms and Conditions.`
        : `Las reglas específicas sobre cancelaciones, reprogramaciones, no asistencia, devoluciones y reembolsos se establecen en la Política de Cancelaciones y Reembolsos vigente.

Ese documento forma parte complementaria de estos Términos y Condiciones.`,
    },
    {
      heading: isEn
        ? "Section 16. No-Show and Abandonment"
        : "Sección 16. No show y abandono",
      content: isEn
        ? `If a participant does not arrive at the meeting point at the indicated time, voluntarily abandons an experience that has already begun, or misses internal connections for reasons attributable to them, this may be considered a no-show or abandonment of the activity, with the consequences established in the applicable policy.`
        : `Si la persona participante no se presenta al punto de encuentro en la hora indicada, abandona voluntariamente la experiencia iniciada o pierde conexiones internas por causas imputables a ella, ello podrá considerarse no show o abandono de la actividad, con los efectos previstos en la política aplicable.`,
    },
    {
      heading: isEn
        ? "Section 17. Intellectual Property and Website Image"
        : "Sección 17. Propiedad intelectual e imagen del sitio",
      content: isEn
        ? `The texts, images, photographs, design, trademarks, logos, trade name, experience listings, and website content are owned by Rutae or are legitimately used under authorization.

They may not be reproduced, exploited, modified, or used without prior written authorization.`
        : `Los textos, imágenes, fotografías, diseño, marcas, logotipos, nombre comercial, fichas de experiencias y contenidos del sitio son titularidad de Rutae o se utilizan legítimamente bajo autorización.

No pueden reproducirse, explotarse, modificarse o utilizarse sin autorización previa y por escrito.`,
    },
    {
      heading: isEn
        ? "Section 18. Limitations of Liability"
        : "Sección 18. Límites de responsabilidad",
      content: isEn
        ? `We are responsible for the proper overall organization of the experience under the terms offered and confirmed, but we will not be responsible for delays, closures, blockades, weather-related causes, acts of authorities, community conflicts, illness, unforeseen events, force majeure, or acts of third parties beyond our reasonable control.

We will also not be responsible for personal expenses, forgotten belongings, purchases made directly from third parties, individual decisions made by participants, or false, incomplete, or late information provided when making the reservation.`
        : `Respondemos por la correcta organización general de la experiencia en los términos ofrecidos y confirmados, pero no seremos responsables por retrasos, cierres, bloqueos, causas climatológicas, actos de autoridad, conflictos comunitarios, enfermedad, caso fortuito, fuerza mayor o hechos de terceros que escapen a nuestro control razonable.

Tampoco seremos responsables por gastos personales, objetos olvidados, compras hechas directamente con terceros, decisiones individuales de los participantes ni por información falsa, incompleta o tardía proporcionada al momento de reservar.`,
    },
    {
      heading: isEn
        ? "Section 19. Communications"
        : "Sección 19. Comunicaciones",
      content: isEn
        ? `Communications regarding availability, confirmations, changes, itineraries, reminders, clarifications, and follow-up will be sent to the email address or contact channels provided by the Customer.

It is the Customer's responsibility to verify that their contact information is correct and to also check their spam or junk mail folder.`
        : `Las comunicaciones sobre disponibilidad, confirmaciones, cambios, itinerarios, recordatorios, aclaraciones y seguimiento se realizarán al correo electrónico o medios de contacto proporcionados por el Cliente.

Es responsabilidad del Cliente verificar que sus datos estén correctos y revisar también su carpeta de correo no deseado.`,
    },
    {
      heading: isEn
        ? "Section 20. Complementary Documents"
        : "Sección 20. Documentos complementarios",
      content: isEn
        ? `In addition to these Terms and Conditions, the Privacy Notice, the Cancellation and Refund Policy, and any other legal or informational document validly published at https://rutae.com.mx to regulate specific aspects of the service will also apply.`
        : `Además de estos Términos y Condiciones, resultan aplicables el Aviso de Privacidad, la Política de Cancelaciones y Reembolsos y cualquier otro documento legal o informativo que publiquemos válidamente en https://rutae.com.mx para regular aspectos específicos del servicio.`,
    },
    {
      heading: isEn
        ? "Section 21. Modifications"
        : "Sección 21. Modificaciones",
      content: isEn
        ? `We may update these Terms and Conditions due to legal, operational, technical, or commercial changes.

The current version will be available at https://rutae.com.mx and will apply to new requests or reservations from the date of publication, unless otherwise required by law.`
        : `Podremos actualizar estos Términos y Condiciones por cambios legales, operativos, técnicos o comerciales.

La versión vigente estará disponible en https://rutae.com.mx y aplicará a nuevas solicitudes o reservaciones desde su publicación, salvo disposición legal en contrario.`,
    },
    {
      heading: isEn
        ? "Section 22. Applicable Law and Jurisdiction"
        : "Sección 22. Ley aplicable y competencia",
      content: isEn
        ? `These Terms and Conditions are governed by the laws of the United Mexican States.

Any dispute will be addressed in accordance with applicable legislation, without prejudice to the jurisdiction of the Federal Consumer Protection Agency (Procuraduría Federal del Consumidor).`
        : `Estos Términos y Condiciones se rigen por las leyes de los Estados Unidos Mexicanos.

Cualquier controversia se atenderá conforme a la legislación aplicable, sin perjuicio de la competencia de la Procuraduría Federal del Consumidor.`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Terms and Conditions" : "Términos y Condiciones"}
      sections={sections}
    />
  );
}
