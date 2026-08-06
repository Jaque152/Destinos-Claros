"use client";

import { useLocale } from 'next-intl';
import { LegalPage } from "@/components/LegalPage";

export default function Terminos() {
  const locale = useLocale();
  const isEn = locale === 'en';

  const sections = [
    {
      heading: isEn ? "Rules of use for Rutae and our escapes" : "Reglas de uso de Rutae y nuestras escapes",
      content: isEn
        ? "Last updated: August 2026\n\nThese Terms and Conditions (hereinafter, the \"Terms\") regulate the use of the website http://rutae.com.mx (the \"Platform\") and the contracting of premium escapes offered by [RAZÓN SOCIAL] with RFC [RFC] (hereinafter, \"Rutae\"). By using the Platform or contracting an experience, you accept these Terms in their entirety."
        : "Última actualización: Agosto 2026\n\nLos presentes Términos y Condiciones (en adelante, los \"Términos\") regulan el uso del sitio web http://rutae.com.mx (la \"Plataforma\") y la contratación de las escapes premium ofrecidas por [RAZÓN SOCIAL] con RFC [RFC] (en adelante, \"Rutae\"). Al utilizar la Plataforma o contratar una experiencia, aceptas estos Términos en su totalidad."
    },
    {
      heading: isEn ? "1. Acceptance of the Terms" : "1. Aceptación de los Términos",
      content: isEn
        ? "The use of the Platform implies full acceptance of these Terms. If you do not agree with any of them, please refrain from using the service. We recommend reviewing this document periodically."
        : "El uso de la Plataforma implica la aceptación íntegra de estos Términos. Si no estás de acuerdo con alguno de ellos, abstente de utilizar el servicio. Recomendamos revisar este documento periódicamente."
    },
    {
      heading: isEn ? "2. Service description" : "2. Descripción del servicio",
      content: isEn
        ? "Rutae is an operator of wellness retreats and shelters in Mexico that commercializes stays, retreats, and wellness experiences designed in collaboration with hosts, boutique hotels, and local operators. Each escape has a specific description available on the Platform, including duration, level, what is included and what is not included, and requirements."
        : "Rutae es un operador de refugios y retiros wellness en México que comercializa estancias, retiros y experiencias de bienestar diseñadas en colaboración con anfitriones, hoteles boutique y operadores locales. Cada escape tiene una descripción específica disponible en la Plataforma, incluyendo duración, nivel, lo que incluye y lo que no incluye, y requisitos."
    },
    {
      heading: isEn ? "3. Booking process" : "3. Proceso de reserva",
      content: isEn
        ? "To book an experience:\n\n• Select the experience of your interest and choose an available date.\n• Indicate the number of adult participants.\n• Complete the requested data and proceed to payment.\n• You will receive a confirmation email with your booking details.\n\nThe reservation is considered confirmed only upon receiving the confirmation email. Rutae reserves the right to reject a reservation for justified reasons, in which case the total amount paid will be refunded."
        : "Para contratar una experiencia:\n\n• Selecciona la experiencia de tu interés y elige fecha disponible.\n• Indica el número de adultos participantes.\n• Completa los datos solicitados y procede al pago.\n• Recibirás un correo de confirmación con los detalles de tu reserva.\n\nLa reserva se considera confirmada únicamente al recibir el correo de confirmación. Rutae se reserva el derecho de rechazar una reserva por motivos justificados, en cuyo caso reembolsará la totalidad del importe pagado."
    },
    {
      heading: isEn ? "4. Payment methods" : "4. Formas de pago",
      content: isEn
        ? "We accept the following payment methods through certified processors:\n\n• Credit card (Visa, MasterCard).\n• Debit card.\n• Other enabled methods subject to processor availability.\n\nAll prices shown are expressed in Mexican pesos (MXN) including VAT, unless expressly stated otherwise. The charge is made at the time of reservation confirmation."
        : "Aceptamos las siguientes formas de pago a través de procesadores certificados:\n\n• Tarjeta de crédito (Visa, MasterCard).\n• Tarjeta de débito.\n• Otros medios habilitados según disponibilidad del procesador.\n\nTodos los precios mostrados están expresados en pesos mexicanos (MXN) con IVA incluido, salvo indicación expresa. El cargo se realiza al momento de la confirmación de la reserva."
    },
    {
      heading: isEn ? "5. Cancellations and modifications" : "5. Cancelaciones y modificaciones",
      content: isEn
        ? "Cancellations and modifications are governed by the current Refund Policy, which forms an integral part of these Terms. We recommend reviewing it before booking."
        : "Las cancelaciones y modificaciones se rigen por la Política de reembolsos vigente, que forma parte integral de estos Términos. Te recomendamos revisarla antes de reservar."
    },
    {
      heading: isEn ? "6. Participation of minors" : "6. Participación de menores de edad",
      content: isEn
        ? "Participating minors must be accompanied by a parent or legal guardian of legal age, who will be responsible for their behavior during the experience. Some routes may have age restrictions due to content or difficulty; these restrictions are indicated in the description of each experience."
        : "Los participantes menores de edad deberán asistir acompañados de un padre, madre o tutor legal mayor de edad, quien será responsable de su comportamiento durante la experiencia. Algunas rutas pueden tener restricciones de edad por contenido o dificultad; estas restricciones se indican en la descripción de cada experiencia."
    },
    {
      heading: isEn ? "7. Participant behavior" : "7. Comportamiento del participante",
      content: isEn
        ? "As a participant you commit to:\n\n• Arrive punctually at the indicated meeting point.\n• Follow the instructions of guides and hosts.\n• Respect the people, places, and traditions we visit.\n• Not carry illicit substances or attend under their influence.\n• Inform in advance about allergies, dietary restrictions, or relevant medical conditions.\n\nRutae reserves the right to exclude from the experience any participant whose behavior puts the group's integrity or the development of the activity at risk, without the right to a refund."
        : "Como participante te comprometes a:\n\n• Llegar puntualmente al punto de encuentro indicado.\n• Seguir las indicaciones de los guías y anfitriones.\n• Respetar a las personas, lugares y tradiciones que visitamos.\n• No portar sustancias ilícitas ni asistir bajo influencia de las mismas.\n• Informar previamente sobre alergias, restricciones alimentarias o condiciones médicas relevantes.\n\nRutae se reserva el derecho de excluir de la experiencia a cualquier participante cuyo comportamiento ponga en riesgo la integridad del grupo o el desarrollo de la actividad, sin derecho a reembolso."
    },
    {
      heading: isEn ? "8. Luggage and belongings" : "8. Equipaje y pertenencias",
      content: isEn
        ? "Participants are responsible for their luggage and belongings throughout the experience. Rutae is not responsible for losses, thefts, or damage to personal objects. We recommend bringing only the essentials and consulting the suggested list for each route."
        : "Los participantes son responsables de su equipaje y pertenencias durante toda la experiencia. Rutae no se hace responsable por pérdidas, robos o daños a objetos personales. Recomendamos llevar únicamente lo indispensable y consultar la lista sugerida de cada ruta."
    },
    {
      heading: isEn ? "9. Operator responsibility" : "9. Responsabilidad del operador",
      content: isEn
        ? "Rutae acts as the operator and coordinator of the escapes. We implement reasonable measures to ensure the quality and safety of the service, but we assume no liability for:\n\n• Events attributable to third-party providers (hotels, transport, independent restaurants).\n• Damages resulting from the participant's failure to follow instructions.\n• Losses or damage to personal objects.\n• Force majeure events described in the following section.\n\nParticipation in the escapes involves a reasonable level of physical activity and mobility. Each participant is responsible for evaluating their physical condition before booking."
        : "Rutae actúa como operador y coordinador de las escapes. Implementamos las medidas razonables para garantizar la calidad y seguridad del servicio, pero no asumimos responsabilidad por:\n\n• Eventos atribuibles a terceros proveedores (hoteles, transporte, restaurantes independientes).\n• Daños derivados del incumplimiento de instrucciones por parte del participante.\n• Pérdidas o daños a objetos personales.\n• Eventos de fuerza mayor descritos en el numeral siguiente.\n\nLa participación en las escapes implica un nivel razonable de actividad física y movilidad. Cada participante es responsable de evaluar su condición física antes de reservar."
    },
    {
      heading: isEn ? "10. Force majeure and fortuitous event" : "10. Fuerza mayor y caso fortuito",
      content: isEn
        ? "Rutae will not be liable for breaches derived from causes beyond its control, including but not limited to: natural disasters, severe weather phenomena, social conflicts, health emergencies, government decisions, interruptions of essential public services, and any other event that reasonably prevents the provision of the service. In these cases, the participant will be offered free rescheduling or a full refund of the amount paid."
        : "Rutae no será responsable por incumplimientos derivados de causas ajenas a su voluntad, incluyendo de manera enunciativa: desastres naturales, fenómenos meteorológicos severos, conflictos sociales, emergencias sanitarias, decisiones gubernamentales, interrupciones de servicios públicos esenciales y cualquier otro evento que impida razonablemente la prestación del servicio. En estos casos se ofrecerá al participante reprogramación sin costo o reembolso completo del importe pagado."
    },
    {
      heading: isEn ? "11. Intellectual property" : "11. Propiedad intelectual",
      content: isEn
        ? "All Platform content (texts, photographs, videos, brands, logos, graphic identity) is owned by Rutae or used under license. Its total or partial reproduction without express written authorization is prohibited.\n\nThe photographs or videos that Rutae takes during the escapes may be used for promotional purposes without any compensation, unless the participant manifests their opposition in writing before the start of the activity."
        : "Todos los contenidos de la Plataforma (textos, fotografías, videos, marcas, logotipos, identidad gráfica) son propiedad de Rutae o se utilizan bajo licencia. Está prohibida su reproducción total o parcial sin autorización expresa por escrito.\n\nLas fotografías o videos que Rutae tome durante las escapes podrán ser utilizadas con fines promocionales sin compensación alguna, salvo que el participante manifieste por escrito su oposición previa al inicio de la actividad."
    },
    {
      heading: isEn ? "12. Modifications to the Terms" : "12. Modificaciones a los Términos",
      content: isEn
        ? "Rutae reserves the right to modify these Terms at any time. Modifications will apply from their publication on the Platform. Already confirmed reservations will be governed by the Terms in force at the time of booking."
        : "Rutae se reserva el derecho de modificar estos Términos en cualquier momento. Las modificaciones aplicarán a partir de su publicación en la Plataforma. Las reservas ya confirmadas se regirán por los Términos vigentes al momento de la contratación."
    },
    {
      heading: isEn ? "13. Applicable law and jurisdiction" : "13. Ley aplicable y jurisdicción",
      content: isEn
        ? "These Terms are governed by the laws in force in the United Mexican States. For their interpretation and compliance, the parties submit to the jurisdiction of the competent courts of Mexico City, expressly waiving any other jurisdiction that may correspond to them."
        : "Estos Términos se rigen por las leyes vigentes en los Estados Unidos Mexicanos. Para la interpretación y cumplimiento de los mismos, las partes se someten a la jurisdicción de los tribunales competentes de la Ciudad de México, renunciando expresamente a cualquier otro fuero que pudiera corresponderles."
    },
    {
      heading: isEn ? "14. Contact" : "14. Contacto",
      content: isEn
        ? "For any questions, clarifications, or claims, write to us at hola@rutae.com.mx or call +52 55 0000 0000 during business hours from Monday to Friday, 9:00 to 18:00 hours (CDMX)."
        : "Para cualquier duda, aclaración o reclamo, escríbenos a hola@rutae.com.mx o llama al +52 55 0000 0000 en horario de Lunes a Viernes de 9:00 a 18:00 horas (CDMX)."
    }
  ];

  return <LegalPage title={isEn ? "Terms and Conditions" : "Términos y Condiciones"} sections={sections} />;
}