"use client";

import { useLocale } from 'next-intl';
import { LegalPage } from "@/components/LegalPage";

export default function PoliticasReembolso() {
  const locale = useLocale();
  const isEn = locale === 'en';

  const sections = [
    {
      heading: isEn ? "Cancellations, modifications and refunds" : "Cancelaciones, modificaciones y devoluciones",
      content: isEn
        ? "Last updated: August 2026\n\nThis policy regulates cancellations, modifications, and refunds for escapes booked at http://rutae.com.mx. It forms an integral part of the Terms and Conditions and applies to all reservations made through the Platform."
        : "Última actualización: Agosto 2026\n\nEsta política regula las cancelaciones, modificaciones y reembolsos de las escapes contratadas en http://rutae.com.mx Forma parte integral de los Términos y condiciones y aplica a toda reserva realizada a través de la Plataforma."
    },
    {
      heading: isEn ? "1. Cancellation periods and refund percentages" : "1. Plazos de cancelación y porcentajes de reembolso",
      content: isEn
        ? "The applicable refund percentage depends on how far in advance the cancellation is requested relative to the experience start date:\n\n• More than 30 days before the experience date: 100%\n• Between 14 and 30 days before: 50%\n• Less than 14 days before: Non-refundable\n\nThe calculation is made taking into account the local Mexican date and time of the formal cancellation request."
        : "El porcentaje de reembolso aplicable depende de la anticipación con la que se solicite la cancelación respecto a la fecha de inicio de la experiencia:\n\n• Más de 30 días antes de la fecha de la experiencia: 100%\n• Entre 14 y 30 días antes: 50%\n• Menos de 14 días antes: No reembolsable\n\nEl cálculo se realiza tomando como referencia la fecha y hora local mexicana de la solicitud formal de cancelación."
    },
    {
      heading: isEn ? "2. Non-refundable cases" : "2. Casos no reembolsables",
      content: isEn
        ? "No refund, whether total or partial, will proceed in the following cases:\n\n• No-show: when the participant does not show up at the meeting point at the indicated time.\n• Late arrival: when the participant arrives after the start of the experience and their incorporation is no longer viable.\n• Personal decision during the activity: when the participant decides to leave the experience once started for reasons not attributable to Rutae.\n• Exclusion for misconduct: when the participant is excluded for violating the rules described in the Terms and Conditions."
        : "No procederá reembolso, total o parcial, en los siguientes casos:\n\n• No presentación (no-show): cuando el participante no se presenta en el punto de encuentro a la hora indicada.\n• Llegada tardía: cuando el participante llega después del inicio de la experiencia y ya no es viable su incorporación.\n• Decisión personal durante la actividad: cuando el participante decide abandonar la experiencia una vez iniciada por motivos no atribuibles a Rutae.\n• Exclusión por mala conducta: cuando el participante es excluido por incumplir las reglas descritas en los Términos y Condiciones."
    },
    {
      heading: isEn ? "3. Cancellations by Rutae" : "3. Cancelaciones realizadas por Rutae",
      content: isEn
        ? "If due to causes attributable to Rutae (insufficient capacity, logistical problems, host unavailability, etc.) we have to cancel an experience, we will offer you at your choice:\n\n• 100% refund of the amount paid, regardless of the date.\n• Rescheduling at no additional cost to an available alternative date.\n• Future credit for the total amount, valid for 12 months, applicable to any route in the catalog.\n\nIn cases of force majeure (severe weather, health emergencies, government decisions) the same scheme applies: full refund, rescheduling, or credit."
        : "Si por causas atribuibles a Rutae (cupo insuficiente, problemas logísticos, indisponibilidad del anfitrión, etc.) tuviéramos que cancelar una experiencia, te ofreceremos a tu elección:\n\n• Reembolso del 100% del importe pagado, sin importar la fecha.\n• Reprogramación sin costo adicional a una fecha alterna disponible.\n• Crédito a futuro por el monto total, con vigencia de 12 meses, aplicable a cualquier ruta del catálogo.\n\nEn casos de fuerza mayor (clima severo, emergencias sanitarias, decisiones gubernamentales) aplica el mismo esquema: reembolso íntegro, reprogramación o crédito."
    },
    {
      heading: isEn ? "4. Modification of reservation instead of cancellation" : "4. Modificación de reserva en lugar de cancelación",
      content: isEn
        ? "If instead of canceling you prefer to modify your reservation (change date, route, or number of participants), consider the following:\n\n• More than 14 days before: no administrative cost, subject to availability and fare difference if the new route has a different price.\n• Between 7 and 14 days before: an administrative charge of 10% of the reservation value applies, plus fare difference if applicable.\n• Less than 7 days before: not possible to modify. Cancellation conditions from point 1 apply."
        : "Si en lugar de cancelar prefieres modificar tu reserva (cambiar de fecha, ruta o número de participantes), considera lo siguiente:\n\n• Más de 14 días antes: sin costo administrativo, sujeto a disponibilidad y a diferencia tarifaria si la nueva ruta tiene precio distinto.\n• Entre 7 y 14 días antes: aplica un cargo administrativo del 10% del valor de la reserva, más diferencia tarifaria si aplica.\n• Menos de 7 días antes: no es posible modificar. Aplican las condiciones de cancelación del punto 1."
    },
    {
      heading: isEn ? "5. Process to request refund or modification" : "5. Proceso para solicitar reembolso o modificación",
      content: isEn
        ? "To request a refund or modification:\n\n• Send an email to hola@rutae.com.mx from the same email used to make the reservation.\n• Include the order number (found in your confirmation email).\n• Clearly indicate if you are requesting cancellation with refund, date modification, or route change.\n• If applicable, briefly describe the reason (not mandatory for cancellations within the 100% timeframe).\n\nYou will receive processing confirmation within 2 business days following your request."
        : "Para solicitar un reembolso o modificación:\n\n• Envía un correo a hola@rutae.com.mx desde el mismo correo con el que realizaste la reserva.\n• Incluye el número de orden (presente en tu correo de confirmación).\n• Indica claramente si solicitas cancelación con reembolso, modificación de fecha o cambio de ruta.\n• Si aplica, describe brevemente el motivo (no obligatorio para cancelaciones dentro del plazo de 100%).\n\nRecibirás confirmación de procesamiento dentro de los 2 días hábiles siguientes a tu solicitud."
    },
    {
      heading: isEn ? "6. Times and method of return" : "6. Tiempos y método de devolución",
      content: isEn
        ? "Approved refunds are processed to the same payment method used for the original reservation. The reflection time depends on the bank or processor and usually takes:\n\n• Credit card: between 5 and 15 business days after approval.\n• Debit card: between 7 and 20 business days after approval.\n• Other methods: according to the corresponding processor's terms.\n\nRutae is not responsible for delays attributable to banking institutions or payment processors."
        : "Los reembolsos aprobados se procesan al mismo medio de pago utilizado para la reserva original. El tiempo de reflejo depende del banco o procesador y suele tomar:\n\n• Tarjeta de crédito: entre 5 y 15 días hábiles después de la aprobación.\n• Tarjeta de débito: entre 7 y 20 días hábiles después de la aprobación.\n• Otros medios: conforme a los plazos del procesador correspondiente.\n\nRutae no se hace responsable por demoras atribuibles a las instituciones bancarias o procesadores de pago."
    },
    {
      heading: isEn ? "7. Future credit" : "7. Crédito a futuro",
      content: isEn
        ? "Future credit generated by partial refund or voluntary decision of the client is valid for 12 months from the date of issue, is applicable to any route in the catalog, and is non-transferable. The client must present the credit code when making the new reservation."
        : "El crédito a futuro generado por reembolso parcial o decisión voluntaria del cliente tiene una vigencia de 12 meses desde la fecha de emisión, es aplicable a cualquier ruta del catálogo y es intransferible. El cliente debe presentar el código de crédito al realizar la nueva reserva."
    },
    {
      heading: isEn ? "8. Disputes and contact" : "8. Disputas y contacto",
      content: isEn
        ? "If you believe your request has not been properly handled, write to us at hola@rutae.com.mx with a detailed description of the case. We will seek a good-faith solution within the following 5 business days.\n\nIf an agreement is not reached, the dispute is governed according to the applicable Terms and Conditions and current Mexican legislation."
        : "Si consideras que tu solicitud no ha sido atendida correctamente, escríbenos a hola@rutae.com.mx con la descripción detallada del caso. Buscaremos una solución de buena fe en los 5 días hábiles siguientes.\n\nEn caso de no llegar a un acuerdo, la disputa se rige conforme a los Terminos y condiciones aplicables y a la legislación mexicana vigente."
    }
  ];

  return <LegalPage title={isEn ? "Refund Policy" : "Políticas de Reembolso"} sections={sections} />;
}