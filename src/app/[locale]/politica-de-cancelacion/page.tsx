
"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function PoliticasReembolso() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn
        ? "Refunds and Returns Policy"
        : "Política de devoluciones y reembolsos",
      content: isEn
        ? `Last updated: October 2026

At Rutae, we strive to provide high-quality tourism and entertainment experiences, with clear planning and personalized attention throughout the entire process. Due to the nature of our services, cancellation, modification, and refund conditions may vary depending on the type of experience, reservation date, and providers involved.

This Refunds and Returns Policy establishes the conditions applicable to requests for cancellation, modification, and refund of services contracted with Rutae.`
        : `Última actualización: Octubre de 2026

En Rutae buscamos brindar experiencias turísticas y de entretenimiento de alta calidad, con una planeación clara y atención personalizada durante todo el proceso. Debido a la naturaleza de los servicios, las condiciones de cancelación, modificación y reembolso pueden variar dependiendo del tipo de experiencia, la fecha de reservación y los proveedores involucrados.

La presente Política de Reembolsos y Devoluciones establece las condiciones aplicables a las solicitudes de cancelación, modificación y reembolso de los servicios contratados con Rutae.`,
    },
    {
      heading: isEn
        ? "1. Scope of the Policy"
        : "1. Alcance de la política",
      content: isEn
        ? `This policy applies to all services and experiences contracted through Rutae, including personalized itineraries, tours, cultural activities, nature and adventure experiences, water activities, gastronomic experiences, tastings, urban events, and other tourism or operational services offered.

Each reservation may be subject to specific conditions that will be communicated to the customer before the service is confirmed.`
        : `Esta política aplica a todos los servicios y experiencias contratados a través de Rutae, incluyendo itinerarios personalizados, tours, actividades culturales, experiencias de naturaleza y aventura, actividades acuáticas, experiencias gastronómicas, catas, eventos urbanos y demás servicios turísticos u operativos ofrecidos.

Cada reservación podrá estar sujeta a condiciones particulares que serán comunicadas al cliente antes de confirmar el servicio.`,
    },
    {
      heading: isEn
        ? "2. General Conditions"
        : "2. Condiciones generales",
      content: isEn
        ? `All services are subject to availability at the time of booking.

Because certain experiences require the hiring or coordination of external providers (such as transportation companies, venues, guides, or accommodation establishments), cancellation and refund conditions largely depend on the policies established by those third parties.

Before making a payment or confirming a reservation, customers are advised to carefully review the specific conditions indicated in the quotation or service confirmation. Acceptance of a quotation and the corresponding payment imply acceptance of the particular conditions applicable to the contracted experience.`
        : `Todos los servicios están sujetos a disponibilidad al momento de realizar la reservación.

Debido a que determinadas experiencias requieren la contratación o coordinación de proveedores externos (como transportistas, recintos, guías o establecimientos de hospedaje), las condiciones de cancelación y reembolso dependen en gran medida de las políticas establecidas por dichos terceros.

Antes de realizar un pago o confirmar una reservación, se recomienda revisar detalladamente las condiciones específicas indicadas en la cotización o confirmación del servicio. La aceptación de una cotización y el pago correspondiente implican la aceptación implícita de las condiciones particulares aplicables a la experiencia contratada.`,
    },
    {
      heading: isEn
        ? "3. Cancellation Requests"
        : "3. Solicitudes de cancelación",
      content: isEn
        ? `All cancellation requests must be formally submitted in writing by email to hola@rutae.com.mx.

The request must include the following information:

• Full name of the person who made the reservation.
• Reservation or quotation number or reference.
• Scheduled date of the experience.
• Contracted service or package.
• Reason for cancellation.
• Contact information for following up on the request.

The date and time when Rutae receives the request by email will be officially considered when determining eligibility and the applicable cancellation percentages or charges.`
        : `Todas las solicitudes de cancelación deberán realizarse formalmente por escrito mediante el correo electrónico: hola@rutae.com.mx.

La solicitud deberá incluir los siguientes datos:

• Nombre completo de la persona que realizó la reservación.
• Número o referencia de la reservación o cotización.
• Fecha programada para la experiencia.
• Servicio o paquete contratado.
• Motivo de la cancelación.
• Datos de contacto para dar seguimiento a la solicitud.

La fecha y hora en que Rutae reciba la solicitud por correo electrónico será la considerada oficialmente para determinar la procedencia y los porcentajes o cargos de cancelación aplicables.`,
    },
    {
      heading: isEn
        ? "4. Cancellations Eligible for Refund"
        : "4. Cancelaciones con derecho a reembolso",
      content: isEn
        ? `When the specific conditions of an experience allow cancellation with a refund, the corresponding amount will be determined according to:

• How far in advance the cancellation is requested before the service date.
• The type of service or package contracted.
• The conditions expressly communicated in the quotation or confirmation.
• Administrative or management expenses already incurred.
• Non-refundable amounts retained by external providers.

When a partial refund applies, any non-recoverable amounts, service charges, bank fees, or penalties will be deducted.`
        : `Cuando las condiciones particulares de la experiencia permitan una cancelación con reembolso, el importe correspondiente será determinado de acuerdo con:

• La anticipación con la que se solicite la cancelación previa a la fecha del servicio.
• El tipo de servicio o paquete contratado.
• Las condiciones informadas expresamente en la cotización o confirmación.
• Los gastos administrativos o de gestión ya realizados.
• Los importes no reembolsables retenidos por proveedores externos.

Cuando corresponda un reembolso parcial, se descontarán los importes, cargos por servicio, comisiones bancarias o penalizaciones que no sean recuperables.`,
    },
    {
      heading: isEn
        ? "5. Non-Refundable Services"
        : "5. Servicios no reembolsables",
      content: isEn
        ? `Some services may be fully or partially non-refundable due to contractual commitments with third parties or the limited-capacity nature of the experience.

These may include:

• Admission tickets to parks, venues, historical sites, or tourist attractions.
• Activities with limited capacity or reservations for exclusive dates.
• Gastronomic experiences or tastings requiring ingredients prepared in advance.
• Private transportation services contracted on demand.
• Accommodation reservations under non-refundable rates.
• Water or adventure activities with dedicated instructors or guides.
• Services purchased under promotions, discounts, or special rates.
• Any item expressly identified as "non-refundable" in the quotation or confirmation.`
        : `Algunos servicios pueden ser total o parcialmente no reembolsables debido a compromisos contractuales con terceros o a la naturaleza de cupo limitado de la experiencia.

Entre ellos pueden encontrarse:

• Entradas a parques, recintos, sitios históricos o atracciones turísticas.
• Actividades con cupo limitado o reservación de fecha exclusiva.
• Experiencias gastronómicas o catas con insumos preparados con anticipación.
• Servicios de transporte privado contratados bajo demanda.
• Reservaciones de hospedaje bajo tarifas no reembolsables.
• Actividades acuáticas o de aventura con instructores o guías dedicados.
• Servicios adquiridos bajo promociones, descuentos o tarifas especiales.
• Cualquier concepto señalado expresamente como "no reembolsable" en la cotización o confirmación.`,
    },
    {
      heading: isEn
        ? "6. Date Changes and Rescheduling"
        : "6. Cambios de fecha y reprogramación",
      content: isEn
        ? `Customers may request a change of date for their experience. The feasibility of making such a change will depend on:

• Availability of spaces and dates on the schedule for the newly requested date.
• Rescheduling conditions and policies of participating providers.
• Type of service or rate contracted.
• How far in advance the request is submitted.
• Applicable price or rate differences depending on the season.

Changes requested by the customer may result in additional charges or rate adjustments when applicable. A date change will not be considered confirmed until Rutae expressly communicates its confirmation to the customer in writing.`
        : `El cliente podrá solicitar un cambio de fecha para su experiencia. La viabilidad de realizar el cambio dependerá de:

• Disponibilidad de cupo y fechas en la agenda para la nueva fecha solicitada.
• Condiciones y políticas de reprogramación de los proveedores participantes.
• Tipo de servicio o tarifa contratada.
• La anticipación con la que se envíe la solicitud.
• Diferencias de precio o tarifa aplicables según la temporada.

Los cambios solicitados por el cliente podrán generar cargos adicionales o nivelación de tarifas cuando resulten aplicables. Un cambio de fecha no se considerará confirmado hasta que Rutae lo comunique expresamente por escrito al cliente.`,
    },
    {
      heading: isEn
        ? "7. Itinerary Adjustments"
        : "7. Ajustes en el itinerario",
      content: isEn
        ? `Itineraries may be adjusted before or during the provision of the service due to weather, logistical, operational, or safety reasons, or circumstances of force majeure.

When an itinerary modification is necessary, efforts will be made to preserve the main purpose of the experience and offer an equivalent alternative. Changes or additions requested directly by the customer during the experience will generate additional costs that must be covered by the customer.`
        : `Los itinerarios pueden ajustarse antes o durante la prestación del servicio debido a razones climáticas, logísticas, operativas, de seguridad o causas de fuerza mayor.

Cuando sea necesario realizar una modificación en el itinerario, se procurará mantener el objetivo principal de la experiencia y ofrecer una alternativa equivalente. Los cambios o adiciones solicitados directamente por el cliente durante el desarrollo de la experiencia generarán costos adicionales que deberán ser cubiertos por el cliente.`,
    },
    {
      heading: isEn
        ? "8. Cancellation Due to Weather Conditions"
        : "8. Cancelación por condiciones climáticas",
      content: isEn
        ? `Certain outdoor, nature-based, water, or adventure experiences depend directly on weather conditions.

When weather conditions pose a risk to participants' safety or prevent the safe execution of an activity, Rutae or the responsible operator may modify, reschedule, or cancel the experience.

In such cases, rescheduling the activity for a later date will be prioritized. If rescheduling is not possible and a refund is applicable under the conditions of the providers involved, the customer will be informed about the available credit balance or the applicable refund procedure.`
        : `Ciertas experiencias al aire libre, en entornos naturales, acuáticos o de aventura dependen directamente de las condiciones del clima.

Cuando las condiciones meteorológicas representen un riesgo para la integridad de los participantes o impidan la realización segura de la actividad, Rutae o el operador a cargo podrán modificar, reprogramar o cancelar la experiencia.

En estos casos, se priorizará la reprogramación de la actividad en una fecha posterior. Si no fuera posible la reprogramación y correspondiera un reembolso conforme a las condiciones de los proveedores involucrados, se informará al cliente sobre el saldo a favor o el procedimiento de devolución aplicable.`,
    },
    {
      heading: isEn
        ? "9. Cancellation Due to Force Majeure or Unforeseen Events"
        : "9. Cancelación por fuerza mayor o caso fortuito",
      content: isEn
        ? `An experience may be modified, rescheduled, or canceled due to circumstances beyond Rutae's reasonable control, such as natural disasters, health emergencies, government restrictions, road or venue closures, demonstrations, or serious failures in local infrastructure.

In these situations, Rutae will provide assistance where possible to offer rescheduling alternatives, credits, or solutions coordinated with the direct service providers.`
        : `Una experiencia podrá ser modificada, reprogramada o cancelada debido a circunstancias fuera del control razonable de Rutae, tales como desastres naturales, emergencias sanitarias, restricciones gubernamentales, cierres viales o de recintos, manifestaciones, o fallas graves en la infraestructura local.

En tales situaciones, Rutae brindará la asistencia posible para ofrecer alternativas de reprogramación, créditos a favor o soluciones coordinadas con los proveedores directos.`,
    },
    {
      heading: isEn
        ? "10. Cancellations by Rutae"
        : "10. Cancelaciones por parte de Rutae",
      content: isEn
        ? `In exceptional circumstances, Rutae may cancel an experience when it is not possible to guarantee safe service delivery or the corresponding quality standards.

If this situation occurs, the customer will be notified immediately and offered:

• Rescheduling of the experience for another date at no additional cost.
• Replacement with an alternative experience or package of equivalent value.
• Credit to be used toward future services.
• Refund of the amount paid, subject to the recovery of funds committed to third parties.`
        : `En circunstancias excepcionales, Rutae podrá cancelar una experiencia cuando no sea posible garantizar la prestación segura o con los estándares de calidad correspondientes.

De presentarse esta situación, se notificará de inmediato al cliente y se le ofrecerá:

• Reprogramación de la experiencia para otra fecha sin costo adicional.
• Sustitución por una experiencia o paquete alternativo de valor equivalente.
• Crédito a favor para ser utilizado en futuros servicios.
• Reembolso del importe pagado sujeto a la recuperación de los fondos comprometidos con terceros.`,
    },
    {
      heading: isEn
        ? "11. Customer No-Show"
        : "11. Inasistencia del cliente (No Show)",
      content: isEn
        ? `If the customer or participants fail to appear at the meeting point, location, and time established in the service confirmation, the reservation will be considered used (No Show).

Failure to attend will not entitle the customer to a refund, reimbursement, or rescheduling of the service, since resources, personnel, and logistics are reserved exclusively for the group or participant. Customers are advised to arrive at least 15 minutes before the agreed time.`
        : `Si el cliente o los participantes no se presentan en el punto de encuentro, lugar y horario establecidos en la confirmación del servicio, la reservación se considerará como utilizada (No Show).

La inasistencia no dará derecho a reembolso, devolución ni reprogramación del servicio, dado que los recursos, personal y logística quedan reservados de forma exclusiva para el grupo o participante. Se recomienda presentarse con al menos 15 minutos de anticipación al horario pactado.`,
    },
    {
      heading: isEn
        ? "12. Customer Delays"
        : "12. Retrasos por parte del cliente",
      content: isEn
        ? `Delays caused by the customer may affect the execution of the scheduled itinerary.

If a delay results in the loss of an activity, reservation, venue admission, or transportation service, any additional costs incurred to restructure the service will be the sole responsibility of the customer. Operational personnel will not be required to extend the duration of the service to compensate for time lost due to the customer's delay.`
        : `Los retrasos ocasionados por el cliente pueden afectar el desarrollo del itinerario programado.

Si un retraso provoca la pérdida de una actividad, reservación, entrada a un recinto o servicio de transporte, los costos adicionales que se generen para la reestructuración del servicio serán responsabilidad exclusiva del cliente. El personal operativo no estará obligado a extender la duración del servicio para compensar el tiempo perdido por retraso del usuario.`,
    },
    {
      heading: isEn
        ? "13. Non-Refundable Expenses"
        : "13. Gastos no reembolsables",
      content: isEn
        ? `Under no circumstances will the following expenses be eligible for a refund or reimbursement:

• Personal expenses of any kind incurred during the trip or activity.
• Tips for guides, drivers, or service personnel.
• Food, beverages, or purchases not originally included in the contracted package.
• Additional admission tickets or activities purchased independently by the customer outside the program.
• Transportation expenses to the initial meeting point when transportation is not included in the contracted service.
• Payment fees, transfer charges, or currency exchange differences charged by financial institutions.`
        : `En ningún caso serán objeto de reembolso o devolución los siguientes conceptos:

• Gastos personales de cualquier índole realizados durante el viaje o actividad.
• Propinas para guías, chóferes o personal de servicio.
• Alimentos, bebidas o compras no incluidos de origen en el paquete contratado.
• Entradas o actividades adicionales contratadas por cuenta del cliente fuera del programa.
• Gastos de transportación hacia el punto de encuentro inicial cuando este no forme parte del servicio contratado.
• Comisiones de pago, transferencias o diferencias cambiarias cobradas por instituciones bancarias.`,
    },
    {
      heading: isEn
        ? "14. Refunds for Third-Party Services"
        : "14. Reembolsos por servicios de terceros",
      content: isEn
        ? `When a service is provided in whole or in part by an external provider, any refund will be subject to that third party's conditions and response times.

Rutae will act as an intermediary to manage the refund request, but the final resolution time will depend on the internal procedures of each service provider.`
        : `Cuando un servicio sea prestado total o parcialmente por un proveedor externo, el reembolso estará sujeto a las condiciones y tiempos de respuesta de dicho tercero. Rutae actuará como intermediario para gestionar la solicitud de devolución, pero el tiempo de resolución final dependerá de los procesos internos de cada empresa proveedora.`,
    },
    {
      heading: isEn
        ? "15. Refund Method and Processing Times"
        : "15. Método y tiempos de reembolso",
      content: isEn
        ? `When a refund is applicable, it will preferably be processed using the same payment method used for the original purchase (bank transfer or credit/debit card).

The time required for the refund to appear in the customer's bank account or statement will depend on the corresponding financial institution or payment gateway. Rutae will not assume responsibility for crediting periods determined by issuing banks.`
        : `Cuando proceda un reembolso, este se procesará preferentemente a través del mismo método de pago utilizado para la compra original (transferencia bancaria o tarjeta de crédito/débito).

El tiempo reflejado en la cuenta o estado de cuenta del cliente dependerá de la institución financiera o pasarela de pago correspondiente. Rutae no asumirá responsabilidad por los plazos de acreditación que dependan de los bancos emisores.`,
    },
    {
      heading: isEn
        ? "16. Refund Request Procedure"
        : "16. Procedimiento para solicitudes de reembolso",
      content: isEn
        ? `All formal refund requests must be sent to: hola@rutae.com.mx.

Once the complete information has been received, our team will evaluate the case within a reasonable period and notify the customer in writing whether the request is approved, including, when applicable, a breakdown of the amounts to be refunded and any charges or deductions applied.`
        : `Toda solicitud formal de reembolso debe enviarse a: hola@rutae.com.mx.

Una vez recibida la información completa, nuestro equipo evaluará el caso en un plazo razonable y notificará al cliente por escrito la procedencia de la solicitud, desglosando, en su caso, los montos a devolver y los conceptos aplicados.`,
    },
    {
      heading: isEn
        ? "17. Changes to This Policy"
        : "17. Modificaciones a esta política",
      content: isEn
        ? `Rutae reserves the right to modify or update this Refunds and Returns Policy at any time to reflect changes in our operations, partnerships with providers, or legislative updates.

The current version will remain available for consultation at: https://rutae.com.mx/.`
        : `Rutae se reserva el derecho de modificar o actualizar la presente Política de Reembolsos y Devoluciones en cualquier momento para reflejar cambios en nuestras operaciones, alianzas con proveedores o actualizaciones legislativas.

La versión vigente estará disponible en todo momento para su consulta en: https://rutae.com.mx/.`,
    },
    {
      heading: isEn
        ? "18. Acceptance"
        : "18. Aceptación",
      content: isEn
        ? `By making a reservation, advance payment, or contracting a service with Rutae, the customer acknowledges having read, understood, and fully accepted the cancellation, modification, and refund conditions established herein.`
        : `Al realizar una reservación, anticipo o contratación con Rutae, el cliente reconoce haber leído, entendido y aceptado en su totalidad las condiciones de cancelación, modificación y reembolso aquí establecidas.`,
    },
    {
      heading: isEn
        ? "19. Contact Channels"
        : "19. Canales de contacto",
      content: isEn
        ? `For any questions, clarifications, cancellation requests, or refund procedures, you may contact our customer service team:

Rutae

• Address: Concha de Villareal 8, San Simón, Benito Juárez, 03660 Mexico City, CDMX
• Email: hola@rutae.com.mx
• Phone: +52 1 55 5440 9456
• Website: rutae.com.mx`
        : `Para cualquier duda, aclaración, solicitud de cancelación o gestión de reembolso, puedes ponerte en contacto con nuestro equipo de atención:

Rutae

• Dirección: Concha de Villareal 8, San Simón, Benito Juárez, 03660 Ciudad de México, CDMX
• Correo electrónico: hola@rutae.com.mx
• Teléfono: +52 1 55 5440 9456
• Sitio web: rutae.com.mx`,
    },
  ];

  return (
    <LegalPage
      title={
        isEn
          ? "Refunds and Returns Policy"
          : "Política de devoluciones y reembolsos"
      }
      sections={sections}
    />
  );
}
