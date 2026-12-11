"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { T } from "@/components/T";
import { HelpCircle } from "lucide-react";

export default function SobreNosotrosPage() {
  const faqs = [
    {
      q: "¿Cómo reservo mi lugar en una ruta?",
      a: "Elige la experiencia que te interese y selecciona tu fecha en línea, o escríbenos para armar un plan a la medida. En menos de 24 horas confirmamos disponibilidad y te compartimos tu enlace seguro de pago."
    },
    {
      q: "¿Qué incluye el precio publicado?",
      a: "Todas las tarifas están en pesos mexicanos con IVA incluido e integran anfitriones locales, degustaciones programadas, accesos y traslados internos señalados en la ficha. Hospedaje y vuelos solo se incluyen en rutas de varios días cuando así se indica."
    },
    {
      q: "¿Organizan experiencias privadas o para grupos?",
      a: "Sí. Preparamos recorridos privados para parejas, familias o equipos de trabajo, ajustando fechas, ritmo y nivel de privacidad."
    },
    {
      q: "¿Qué métodos de pago aceptan y cómo funcionan las cancelaciones?",
      a: "Aceptamos tarjetas Visa, Mastercard y transferencia bancaria. Puedes cancelar con reembolso total hasta 14 días antes en rutas estándar (consulta nuestra política de reembolso para rutas de varios días o viajes a la medida)."
    },
    {
      q: "¿Hay recorridos disponibles en inglés?",
      a: "Nuestros anfitriones hablan español de forma nativa y contamos con guías bilingües español/inglés bajo solicitud previa al momento de reservar."
    },
    {
      q: "¿Pueden adaptar el menú por alergias o dieta?",
      a: "Por supuesto. Atendemos opciones vegetarianas, veganas o libres de alérgenos siempre que nos avises con anticipación para coordinarlo con las cocineras y anfitriones."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />

      <main className="flex-1 w-full relative z-10 pt-32 pb-24">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

          {/* Introducción */}
          <section className="max-w-3xl mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-4">
              <T>Sobre Destinos Claros</T>
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-semibold text-foreground leading-tight mb-5">
              <T>Viajes gastronómicos contados con honestidad.</T>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              <T>Conectamos a viajeros curiosos con cocineras tradicionales, productores y comunidades de México bajo una regla simple: claridad total en cada paso.</T>
            </p>
          </section>

          {/* Imagen Panorámica */}
          <figure className="w-full h-[42vh] md:h-[58vh] relative overflow-hidden rounded-[2rem] bg-muted mb-16 border border-border shadow-md">
            <img
              src="https://images.unsplash.com/photo-1683771419683-d6bd7835cc48?q=80&w=2000&auto=format&fit=crop"
              alt="Cocina tradicional y hospitalidad en Oaxaca, México"
              className="w-full h-full object-cover"
            />
          </figure>

          {/* Propósito */}
          <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-20 bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider block mb-2">
                <T>Nuestra filosofía</T>
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-foreground">
                <T>Raíz, mesa y trato justo</T>
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-muted-foreground text-base leading-relaxed">
              <p className="text-foreground text-lg font-medium leading-relaxed">
                <T>El verdadero valor de un destino está en las personas que cultivan la tierra, encienden el fogón y comparten su historia sin guiones turísticos.</T>
              </p>
              <p>
                <T>En Destinos Claros trabajamos de forma directa con familias, mercados, fincas y talleres locales. Así garantizamos que cada recorrido genere un beneficio real en la comunidad y que tú sepas exactamente qué esperar antes de viajar.</T>
              </p>
            </div>
          </section>

          {/* Preguntas Frecuentes */}
          <section className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <T>Preguntas frecuentes</T>
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground leading-tight mb-3">
                <T>Todo claro antes de salir</T>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <T>Resolvemos las dudas más comunes sobre reservas, pagos y personalización.</T>
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl p-6 md:p-7 shadow-sm">
                  <div className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-lg bg-secondary text-primary text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                        <T>{faq.q}</T>
                      </h3>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        <T>{faq.a}</T>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
