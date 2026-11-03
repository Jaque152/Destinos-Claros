
"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function PoliticasReembolso() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn
        ? "Cancellation and Refund Policy"
        : "Política de Cancelaciones y Reembolsos",
      content: isEn
        ? `Effective date: October 2026`
        : `Fecha de vigencia: Octubre 2026`,
    },
    {
      heading: isEn
        ? "Section 1. Who Handles Requests"
        : "Sección 1. Quién atiende las solicitudes",
      content: isEn
        ? `At Rutae, located at Concha De Villareal 8, San Simón, Benito Juárez, 03660 Mexico City, CDMX, website https://rutae.com.mx, email hola@rutae.com.mx, and telephone +52 1 55 5440 9456, we handle cancellation, rescheduling, and refund requests related to our gastronomic and cultural experiences in Mexico.

This policy supplements the Terms and Conditions and explains when a cancellation is permitted, when a full or partial refund may apply, when a refund is not applicable, and how requests must be submitted.`
        : `En Rutae, con domicilio en Concha De Villareal 8, San Simón, Benito Juárez, 03660 Ciudad De México, CDMX, sitio https://rutae.com.mx, correo hola@rutae.com.mx y teléfono +52 1 55 5440 9456, atendemos las solicitudes de cancelación, reprogramación y reembolso relacionadas con nuestras experiencias gastronómicas y culturales en México.

Esta política complementa los Términos y Condiciones y explica en qué casos procede una cancelación, cuándo puede haber reembolso total o parcial, cuándo no procede y cómo debe solicitarse.`,
    },
    {
      heading: isEn
        ? "Section 2. Scope of This Policy"
        : "Sección 2. Alcance de esta política",
      content: isEn
        ? `This policy generally applies to gastronomic and cultural experiences booked with Rutae, including individual, private, or personalized services.

Each request is reviewed considering the contracted experience, departure date, type of service, number of participants, components reserved with third parties, and the time at which the request is submitted.`
        : `Esta política aplica de forma general a las experiencias gastronómicas y culturales reservadas con Rutae, incluyendo servicios individuales, privados o personalizados.

Cada solicitud se revisa considerando la experiencia contratada, la fecha de salida, el tipo de servicio, el número de participantes, los componentes apartados con terceros y el momento en que se presenta la solicitud.`,
    },
    {
      heading: isEn
        ? "Section 3. General Flexible Cancellation Rule"
        : "Sección 3. Regla general de cancelación flexible",
      content: isEn
        ? `When an experience listing states "flexible cancellation up to 14 days before," this means that the customer may request cancellation up to 14 calendar days before the experience start date and, in principle, may qualify for the corresponding refund under this Policy.

After that deadline, refund eligibility will depend on the type of experience, services already reserved, non-recoverable charges, and the operational conditions or third-party providers involved.`
        : `Cuando en la ficha de una experiencia se indique “cancelación flexible hasta 14 días antes”, ello significa que la persona cliente podrá solicitar la cancelación hasta 14 días naturales antes de la fecha de inicio de la experiencia y, en principio, podrá acceder al reembolso correspondiente conforme a esta Política.

Después de ese plazo, la procedencia del reembolso dependerá del tipo de experiencia, de los servicios ya apartados, de los cargos no recuperables y de las condiciones operativas o de terceros involucrados.`,
    },
    {
      heading: isEn
        ? "Section 4. Customer Cancellation 14 or More Days in Advance"
        : "Sección 4. Cancelación por parte del cliente con 14 días o más de anticipación",
      content: isEn
        ? `If cancellation is requested 14 or more calendar days before the experience begins, a refund of the amount paid will be issued, except for justified deductions corresponding to effectively non-recoverable charges already committed to third parties for that reservation, provided that such charges were disclosed or reasonably arise from the nature of the reserved service.

For personalized, private, group, or extraordinary-component experiences, a refund within this period may also depend on whether specific non-recoverable reservations had already been made with accommodation providers, transportation companies, host communities, cooks, producers, or other local providers.`
        : `Si la cancelación se solicita con 14 días naturales o más de anticipación respecto del inicio de la experiencia, procederá el reembolso del monto pagado, salvo deducciones justificadas por cargos efectivamente no recuperables ya comprometidos con terceros para esa reservación, siempre que dichos cargos hayan sido informados o deriven razonablemente de la naturaleza del servicio reservado.

En experiencias personalizadas, privadas, de grupo o con componentes extraordinarios, el reembolso dentro de ese plazo también podrá depender de si ya existían apartados específicos no recuperables con hospedajes, transportistas, comunidades anfitrionas, cocineras, productores u otros proveedores locales.`,
    },
    {
      heading: isEn
        ? "Section 5. Customer Cancellation Less Than 14 Days in Advance"
        : "Sección 5. Cancelación por parte del cliente con menos de 14 días de anticipación",
      content: isEn
        ? `If cancellation is requested within the 13 calendar days preceding the start of the experience, the refund may be partial or may not be applicable, depending on the level of operational commitments already assumed and the services already reserved.

In such cases, we may consider, among other factors, accommodation reservations, transportation, supplies, local coordination, blocked capacity, payments to hosts, administrative costs, and other expenses reasonably related to the reservation.`
        : `Si la cancelación se solicita dentro de los 13 días naturales previos al inicio de la experiencia, el reembolso podrá ser parcial o improcedente, según el nivel de compromiso operativo ya asumido y los servicios ya reservados.

En estos casos podremos considerar, entre otros elementos, apartados de hospedaje, transporte, insumos, coordinación local, cupo bloqueado, pagos a anfitriones, costos administrativos y otras erogaciones razonablemente vinculadas con la reservación.`,
    },
    {
      heading: isEn
        ? "Section 6. One-Day Experiences"
        : "Sección 6. Experiencias de un día",
      content: isEn
        ? `For one-day experiences, the refund assessment will particularly consider whether there is limited capacity, community-based logistics, prepared supplies, locally contracted transportation, or specific coordination with local hosts.

When cancellation is requested within the 13 calendar days preceding the experience start date, cancellation with a refund will not be permitted, unless there is a cause attributable to Rutae or a circumstance expressly provided for in this policy or applicable legislation.`
        : `En experiencias de un día, el análisis del reembolso considerará especialmente si existe cupo limitado, logística comunitaria, insumos preparados, transportación local ya contratada o coordinación específica con anfitriones locales.

Cuando la cancelación se solicite dentro de los 13 días naturales previos al inicio de la experiencia, no procederá la cancelación con reembolso, salvo que exista una causa imputable a Rutae o un supuesto expresamente previsto en esta política o en la legislación aplicable.`,
    },
    {
      heading: isEn
        ? "Section 7. Multi-Day Routes and Experiences with Accommodation or Transportation"
        : "Sección 7. Rutas de varios días y experiencias con hospedaje o transporte",
      content: isEn
        ? `For routes lasting two or more days, or experiences that include accommodation, transportation, or services provided by third parties, cancellation may result in higher charges or the full or partial denial of a refund if reservations, blocked capacity, deposits, or non-recoverable payments have already been made.

Cancellation by the customer alone does not require Rutae to absorb penalties imposed by hotels, transportation companies, operators, communities, or third parties when such penalties apply to the specific reservation.`
        : `En rutas de dos o más días, o en experiencias que incluyan hospedaje, transporte o servicios prestados por terceros, la cancelación puede generar cargos mayores o la improcedencia total o parcial del reembolso si ya existen reservaciones, bloqueos, anticipos o pagos no recuperables.

La sola cancelación por parte del cliente no obliga a Rutae a absorber penalizaciones impuestas por hoteles, transportistas, operadores, comunidades o terceros cuando dichas penalizaciones resulten aplicables a la reservación concreta.`,
    },
    {
      heading: isEn
        ? "Section 8. Personalized and Private Experiences"
        : "Sección 8. Experiencias personalizadas y privadas",
      content: isEn
        ? `Personalized, private, or tailor-made experiences may require special coordination, operational proposals, schedule blocks, specific reservations, and advance payments to third parties.

Therefore, their cancellation conditions may be more restrictive than those of a standard experience in the catalog, provided that this was communicated before payment or at the time of confirmation.

When a personalized experience involves exclusive design, individualized management, or blocking dates with limited capacity, we may retain all or part of the amounts related to work or reservations already completed.`
        : `Las experiencias personalizadas, privadas o diseñadas a la medida pueden requerir coordinación especial, propuestas operativas, bloqueos de agenda, apartados específicos y pagos anticipados a terceros.

Por ello, sus condiciones de cancelación podrán ser más restrictivas que las de una experiencia estándar del catálogo, siempre que ello se haya informado antes del pago o al momento de la confirmación.

Cuando una experiencia personalizada implique diseño exclusivo, gestión individualizada o bloqueo de fechas con capacidad limitada, podremos retener total o parcialmente montos vinculados con trabajos o apartados ya realizados.`,
    },
    {
      heading: isEn
        ? "Section 9. Rescheduling at the Customer's Request"
        : "Sección 9. Reprogramación por solicitud del cliente",
      content: isEn
        ? `If the customer does not wish to cancel but requests a date change, we may review the possibility of rescheduling the experience, subject to availability, season, acceptance by participating third parties, and operational feasibility.

Rescheduling is not an automatic right and may involve price differences, adjustments to conditions, or practical impossibility depending on the selected experience.`
        : `Si el cliente no desea cancelar, pero solicita mover la fecha, podremos revisar la posibilidad de reprogramar la experiencia, sujeto a disponibilidad, temporada, aceptación de terceros participantes y viabilidad operativa.

La reprogramación no constituye un derecho automático y puede implicar diferencias de precio, ajustes de condiciones o imposibilidad práctica según la experiencia elegida.`,
    },
    {
      heading: isEn
        ? "Section 10. Cancellation or Changes Due to Operational, Weather, or Safety Reasons"
        : "Sección 10. Cancelación o cambio por causas operativas, climatológicas o de seguridad",
      content: isEn
        ? `If an experience cannot take place due to weather, safety concerns, acts of authorities, blockades, local contingencies, unavailability of host communities, or any reasonable cause beyond Rutae's control, a full refund of the amount actually paid for the experience not provided will apply.

The applicable option will depend on when the contingency occurs, the progress of logistical arrangements, and the components already delivered or that are non-recoverable.`
        : `Si una experiencia no puede llevarse a cabo por clima, seguridad, actos de autoridad, bloqueos, contingencias locales, indisponibilidad comunitaria o cualquier causa razonable ajena al control de Rutae, procederá el reembolso total del monto efectivamente pagado por la experiencia no prestada.

La opción aplicable dependerá del momento de la contingencia, del grado de avance de la logística y de los componentes ya ejecutados o no recuperables.`,
    },
    {
      heading: isEn
        ? "Section 11. Services Already Started or Partially Provided"
        : "Sección 11. Servicios ya iniciados o parcialmente prestados",
      content: isEn
        ? `A full refund will not apply when the experience has already begun or when a substantial part of the service has already been provided.

If the service was partially provided and interrupted for reasons attributable to Rutae, we may assess a proportional refund or an equivalent solution, considering the components actually enjoyed, delivered, or consumed.`
        : `No procederá el reembolso total cuando la experiencia ya haya iniciado o cuando una parte sustancial del servicio ya haya sido prestada.

Si la prestación fue parcial y se interrumpe por causas atribuibles a Rutae, podremos analizar un reembolso proporcional o una solución equivalente, considerando los componentes efectivamente disfrutados, ejecutados o consumidos.`,
    },
    {
      heading: isEn
        ? "Section 12. No-Show, Abandonment, and Customer-Related Delays"
        : "Sección 12. No show, abandono y retrasos imputables al cliente",
      content: isEn
        ? `If a participant does not arrive at the meeting point at the indicated time, voluntarily abandons an experience that has already begun, or misses transfers, admissions, or activities for reasons attributable to them, this will be considered a no-show or abandonment.

In such cases, a refund may be fully or partially denied.

Personal delays, errors in independently arranged itineraries, missing documentation, failure to follow prior instructions, or unilateral decisions by the customer do not, by themselves, create a right to a refund.`
        : `Si la persona participante no se presenta al punto de encuentro a la hora indicada, abandona voluntariamente la experiencia iniciada o pierde traslados, accesos o actividades por causas imputables a ella, ello se considerará no show o abandono.

En esos casos, el reembolso podrá ser improcedente total o parcialmente.

Los retrasos personales, errores en itinerarios propios, omisiones de documentación, falta de atención a las instrucciones previas o decisiones unilaterales del cliente no generan, por sí mismos, derecho a reembolso.`,
    },
    {
      heading: isEn
        ? "Section 13. Cases That May Qualify for a Refund"
        : "Sección 13. Qué casos sí pueden dar lugar a reembolso",
      content: isEn
        ? `A full or partial refund may apply, depending on the circumstances, when any of the following occurs:

• Duplicate charge.
• Incorrect charge.
• Definitive inability to provide the experience for a reason directly attributable to Rutae.
• Total cancellation or suspension without a reasonable alternative when there are no delivered or non-recoverable components justifying a deduction.
• Substantial difference between the contracted service and what was actually offered, which was not reasonably corrected.`
        : `Podrá proceder reembolso total o parcial, según el caso, cuando ocurra alguno de estos supuestos:

• Cobro duplicado.
• Cargo incorrecto.
• Imposibilidad definitiva de prestar la experiencia por causa directamente imputable a Rutae.
• Cancelación o suspensión total sin alternativa razonable cuando no existan componentes ejecutados o no recuperables que justifiquen retención.
• Diferencia sustancial entre lo contratado y lo efectivamente ofrecido, no subsanada de manera razonable.`,
    },
    {
      heading: isEn
        ? "Section 14. Cases That Do Not Automatically Qualify for a Refund"
        : "Sección 14. Qué casos no generan reembolso por sí solos",
      content: isEn
        ? `There will be no automatic refund for a change of mind, personal reasons not communicated in a timely manner, minor inconveniences inherent to travel, reasonable itinerary variations, adverse weather without total cancellation, or the inability to fully enjoy part of an experience for reasons beyond Rutae's control.

Refunds also do not apply to services not included in the confirmed listing or proposal, nor to personal expenses, purchases made directly from third parties, tips, flights, buses, or other items contracted outside Rutae.`
        : `No habrá reembolso automático por cambio de opinión, razones personales no informadas oportunamente, molestias menores inherentes al viaje, variaciones razonables del itinerario, clima adverso sin cancelación total, o por la imposibilidad de disfrutar plenamente una parte de la experiencia por causas ajenas al control de Rutae.

Tampoco procede reembolso por servicios no incluidos en la ficha o propuesta confirmada, ni por gastos personales, compras directas con terceros, propinas, vuelos, autobuses u otros conceptos contratados fuera de Rutae.`,
    },
    {
      heading: isEn
        ? "Section 15. How to Request a Cancellation or Refund"
        : "Sección 15. Cómo solicitar una cancelación o reembolso",
      content: isEn
        ? `The request must be sent to hola@rutae.com.mx with the subject line "Cancellation and/or Refund", including at least:

• Name of the reservation holder.
• Contracted experience.
• Start date.
• Amount paid.
• Reason for the request.
• Documentation or explanation necessary to review the case.

We may request additional information to verify identity, payment ownership, reservation reference number, experience conditions, or the circumstances surrounding the request.`
        : `La solicitud deberá enviarse a hola@rutae.com.mx con el asunto “Cancelación y/o Reembolso”, indicando al menos:

• Nombre de la persona titular de la reservación.
• Experiencia contratada.
• Fecha de inicio.
• Monto pagado.
• Motivo de la solicitud.
• Documentación o explicación necesaria para revisar el caso.

Podremos solicitar información adicional para verificar identidad, titularidad del pago, folio de reservación, condiciones de la experiencia o circunstancias de la solicitud.`,
    },
    {
      heading: isEn
        ? "Section 16. Response Times"
        : "Sección 16. Tiempos de respuesta",
      content: isEn
        ? `We will acknowledge receipt and provide an initial response by email within 5 business days, counted from the date we receive the request with the information necessary to review it.

If the refund is approved, we will notify you by email that the request has been resolved and that the refund is being processed.

The time required for the refunded amount to appear will depend on the corresponding banking institution or payment processor.`
        : `Acusaremos recibo y daremos respuesta inicial por correo electrónico dentro de 5 días hábiles, contados a partir de que recibamos la solicitud con la información necesaria para revisarla.

Si el reembolso resulta procedente, notificaremos por correo electrónico que la solicitud fue resuelta y que el reembolso se encuentra en proceso.

El tiempo en que el monto se refleje dependerá de la institución bancaria o del procesador de pago correspondiente.`,
    },
    {
      heading: isEn
        ? "Section 17. Refund Method"
        : "Sección 17. Forma del reembolso",
      content: isEn
        ? `When a refund is applicable, it will preferably be issued through the same payment method used by the person who made the reservation.

We do not issue refunds to unidentified third parties or through methods that prevent payment traceability from being verified.

The time required for the amount to appear will also depend on the bank, card issuer, payment gateway, or processor involved.`
        : `Cuando un reembolso proceda, se realizará preferentemente al mismo medio de pago utilizado por la persona que hizo la reservación.

No realizamos devoluciones a terceros no identificados ni por medios que impidan validar la trazabilidad del pago.

El tiempo en que el monto se refleje dependerá además del banco, emisor, pasarela o procesador de pago involucrado.`,
    },
    {
      heading: isEn
        ? "Section 18. Chargebacks"
        : "Sección 18. Contracargos",
      content: isEn
        ? `Before initiating a chargeback with a financial institution, we ask customers to first use Rutae's direct clarification channel.

If a chargeback is initiated for an experience that was properly described, confirmed, or partially provided, we may defend the transaction using records, emails, forms, receipts, and other applicable evidence.`
        : `Antes de promover un contracargo ante la institución financiera, pedimos que la persona cliente agote primero el canal directo de aclaración con Rutae.

Si se inicia un contracargo sobre una experiencia correctamente informada, confirmada o parcialmente prestada, podremos defender la operación con los registros, correos, formularios, comprobantes y demás evidencia aplicable.`,
    },
    {
      heading: isEn
        ? "Section 19. Changes to This Policy"
        : "Sección 19. Cambios a esta política",
      content: isEn
        ? `We may update this Cancellation and Refund Policy due to legal, operational, commercial, or technical changes.

The current version will be available at https://rutae.com.mx with its corresponding effective date.

This policy will be interpreted in accordance with the laws of the United Mexican States, without waiving the rights granted to consumers under consumer protection legislation.`
        : `Podremos actualizar esta Política de Cancelaciones y Reembolsos por cambios legales, operativos, comerciales o técnicos.

La versión vigente estará disponible en https://rutae.com.mx con su fecha de vigencia correspondiente.

La presente política se interpretará conforme a las leyes de los Estados Unidos Mexicanos, sin renuncia a los derechos que la legislación de protección al consumidor reconoce a las personas consumidoras.`,
    },
  ];

  return (
    <LegalPage
      title={
        isEn
          ? "Cancellation and Refund Policy"
          : "Política de Cancelaciones y Reembolsos"
      }
      sections={sections}
    />
  );
}
