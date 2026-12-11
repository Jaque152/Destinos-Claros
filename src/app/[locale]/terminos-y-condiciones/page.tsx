"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function Terminos() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn ? "Terms and Conditions" : "Términos y Condiciones",
      content: isEn ? `Effective date: December 2026` : `Fecha de vigencia: Diciembre 2026`,
    },
    {
      heading: isEn ? "Section 1. Who Provides the Service" : "Sección 1. Quién presta el servicio",
      content: isEn
        ? `At Destinos Claros, located at Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Mexico City, CDMX, website https://destinosclaros.com.mx, and email hello@destinosclaros.com.mx, we make these Terms and Conditions available to regulate access to the website, reservations, and the contracting of gastronomic and cultural experiences in Mexico.`
        : `En Destinos Claros, con domicilio en Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Ciudad de México, CDMX, sitio https://destinosclaros.com.mx y correo hello@destinosclaros.com.mx, ponemos a disposición estos Términos y Condiciones para regular el acceso al sitio, las reservaciones y la contratación de experiencias gastronómicas y culturales en México.`,
    },
    {
      heading: isEn ? "Section 2. What We Offer" : "Sección 2. Qué ofrecemos",
      content: isEn
        ? `We offer gastronomic and cultural experiences in Mexico, including tours, workshops, routes, market visits, and gatherings with traditional cooks, producers, and host communities.`
        : `Ofrecemos experiencias gastronómicas y culturales en México, incluyendo recorridos, talleres, rutas, visitas a mercados y convivencias con cocineras tradicionales, productores y comunidades anfitrionas.`,
    },
    {
      heading: isEn ? "Section 3. Availability and Capacity" : "Sección 3. Disponibilidad y cupo",
      content: isEn
        ? `All experiences are subject to availability, season, limited capacity, weather conditions, safety conditions, and final confirmation.`
        : `Todas las experiencias están sujetas a disponibilidad, temporada, cupo limitado, condiciones climatológicas, condiciones de seguridad y confirmación final.`,
    },
    {
      heading: isEn ? "Section 4. Reservations" : "Sección 4. Reservaciones",
      content: isEn
        ? `A reservation is only considered confirmed when Destinos Claros has expressly accepted it and validated the corresponding payment.`
        : `La reservación solo se considera confirmada cuando exista aceptación expresa de Destinos Claros y validación del pago correspondiente.`,
    },
    {
      heading: isEn ? "Section 5. Published and Personalized Experiences" : "Sección 5. Experiencias publicadas y personalizadas",
      content: isEn
        ? `Experiences published in the catalog include a description, inclusions, exclusions, and price per person. Personalized experiences are governed by the confirmed proposal and these Terms and Conditions.`
        : `Las experiencias publicadas en el catálogo cuentan con descripción, inclusiones, exclusiones y precio por persona. Las experiencias personalizadas se rigen por la propuesta confirmada y estos Términos y Condiciones.`,
    },
    {
      heading: isEn ? "Section 6. Prices and Taxes" : "Sección 6. Precios e impuestos",
      content: isEn
        ? `Prices published in the catalog are expressed in Mexican pesos (MXN), include VAT, and are stated per person.`
        : `Los precios publicados en el catálogo se expresan en pesos mexicanos (MXN), incluyen IVA y se muestran por persona.`,
    },
    {
      heading: isEn ? "Section 7. Payment Methods" : "Sección 7. Formas de pago",
      content: isEn
        ? `Payment may be made through the methods enabled on the website. Destinos Claros will not be obligated to confirm a reservation until payment has been validated.`
        : `El pago podrá realizarse por los medios habilitados en el sitio. Destinos Claros no estará obligada a confirmar una reservación mientras el pago no haya sido validado.`,
    },
    {
      heading: isEn ? "Section 8. What Each Experience Includes and Excludes" : "Sección 8. Inclusiones y exclusiones",
      content: isEn
        ? `Each experience listing or personalized proposal specifies what is included and what is not included. Users must carefully review this information before booking.`
        : `Cada ficha o propuesta personalizada indica lo que está incluido y lo que no está incluido. La persona usuaria debe revisar esa información antes de reservar.`,
    },
    {
      heading: isEn ? "Section 9. Participation, Punctuality, and Conduct" : "Sección 9. Participación, puntualidad y conducta",
      content: isEn
        ? `Participants must arrive on time at the designated meeting point and follow safety and cultural respect instructions.`
        : `Las personas participantes deben presentarse puntualmente en el punto de encuentro indicado y seguir las instrucciones de seguridad y respeto cultural.`,
    },
    {
      heading: isEn ? "Section 10. Intellectual Property" : "Sección 10. Propiedad intelectual",
      content: isEn
        ? `The texts, design, trademarks, logos, and website content are owned by Destinos Claros or used under authorization.`
        : `Los textos, diseño, marcas, logotipos y contenidos del sitio son titularidad de Destinos Claros o se utilizan legítimamente bajo autorización.`,
    },
    {
      heading: isEn ? "Section 11. Applicable Law and Jurisdiction" : "Sección 11. Ley aplicable y competencia",
      content: isEn
        ? `These Terms and Conditions are governed by the laws of the United Mexican States, without prejudice to the jurisdiction of PROFECO.`
        : `Estos Términos y Condiciones se rigen por las leyes de los Estados Unidos Mexicanos, sin perjuicio de la competencia de la Procuraduría Federal del Consumidor.`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Terms and Conditions" : "Términos y Condiciones"}
      sections={sections}
    />
  );
}
