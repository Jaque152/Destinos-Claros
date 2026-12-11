"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function PoliticasReembolso() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn ? "Cancellation and Refund Policy" : "Política de Cancelaciones y Reembolsos",
      content: isEn ? `Effective date: December 2026` : `Fecha de vigencia: Diciembre 2026`,
    },
    {
      heading: isEn ? "Section 1. Who Handles Requests" : "Sección 1. Quién atiende las solicitudes",
      content: isEn
        ? `At Destinos Claros, located at Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Mexico City, CDMX, website https://destinosclaros.com.mx, and email hello@destinosclaros.com.mx, we handle cancellation, rescheduling, and refund requests.`
        : `En Destinos Claros, con domicilio en Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Ciudad de México, CDMX, sitio https://destinosclaros.com.mx y correo hello@destinosclaros.com.mx, atendemos las solicitudes de cancelación, reprogramación y reembolso.`,
    },
    {
      heading: isEn ? "Section 2. Customer Cancellation 14 or More Days in Advance" : "Sección 2. Cancelación con 14 días o más de anticipación",
      content: isEn
        ? `If cancellation is requested 14 or more calendar days before the experience begins, a refund of the amount paid will be issued, except for justified deductions corresponding to effectively non-recoverable charges already committed to third parties.`
        : `Si la cancelación se solicita con 14 días naturales o más de anticipación respecto del inicio de la experiencia, procederá el reembolso del monto pagado, salvo deducciones justificadas por cargos efectivamente no recuperables ya comprometidos con terceros.`,
    },
    {
      heading: isEn ? "Section 3. Customer Cancellation Less Than 14 Days in Advance" : "Sección 3. Cancelación con menos de 14 días de anticipación",
      content: isEn
        ? `If cancellation is requested within the 13 calendar days preceding the start of the experience, the refund may be partial or may not be applicable, depending on operational commitments already assumed.`
        : `Si la cancelación se solicita dentro de los 13 días naturales previos al inicio de la experiencia, el reembolso podrá ser parcial o improcedente, según el nivel de compromiso operativo ya asumido.`,
    },
    {
      heading: isEn ? "Section 4. Multi-Day and Personalized Experiences" : "Sección 4. Rutas de varios días y experiencias personalizadas",
      content: isEn
        ? `For multi-day routes or personalized experiences that include accommodation, transportation, or advance payments to third parties, cancellation conditions may be more restrictive as informed upon confirmation.`
        : `En rutas de dos o más días o experiencias personalizadas que incluyan hospedaje, transporte o anticipos a terceros, las condiciones de cancelación podrán ser más restrictivas conforme a lo informado al confirmar.`,
    },
    {
      heading: isEn ? "Section 5. Operational, Weather, or Safety Cancellations" : "Sección 5. Causas operativas, climatológicas o de seguridad",
      content: isEn
        ? `If an experience cannot take place due to weather, safety concerns, or causes beyond Destinos Claros' control, a full refund of the amount paid for the experience not provided will apply.`
        : `Si una experiencia no puede llevarse a cabo por clima, seguridad o causas ajenas al control de Destinos Claros, procederá el reembolso total del monto pagado por la experiencia no prestada.`,
    },
    {
      heading: isEn ? "Section 6. How to Request a Cancellation or Refund" : "Sección 6. Cómo solicitar una cancelación o reembolso",
      content: isEn
        ? `The request must be sent to hello@destinosclaros.com.mx with the subject line "Cancellation and/or Refund", including the reservation holder's name, experience, start date, amount paid, and reason. We will respond within 5 business days.`
        : `La solicitud deberá enviarse a hello@destinosclaros.com.mx con el asunto “Cancelación y/o Reembolso”, indicando nombre del titular, experiencia, fecha de inicio, monto pagado y motivo. Responderemos dentro de 5 días hábiles.`,
    },
    {
      heading: isEn ? "Section 7. Chargebacks and Applicable Law" : "Sección 7. Contracargos y ley aplicable",
      content: isEn
        ? `Before initiating a chargeback, please contact Destinos Claros directly at hello@destinosclaros.com.mx. This policy is governed by the laws of the United Mexican States.`
        : `Antes de promover un contracargo, te pedimos agotar primero el canal directo con Destinos Claros en hello@destinosclaros.com.mx. Esta política se rige por las leyes de los Estados Unidos Mexicanos.`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Cancellation and Refund Policy" : "Política de Cancelaciones y Reembolsos"}
      sections={sections}
    />
  );
}
