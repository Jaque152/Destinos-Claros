"use client";
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useLocale } from 'next-intl';
import Link from "next/link";
import { T } from "@/components/T";

export function Hero() {
  const locale = useLocale();

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-texture pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Columna Izquierda: Propuesta de valor clara y luminosa */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <T>Turismo culinario por México</T>
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-foreground leading-[1.08] tracking-tight mb-6">
              <T>Viaja al corazón de cada mesa,</T>{" "}
              <span className="text-primary italic font-normal">
                <T>sin letras chiquitas.</T>
              </span>
            </h1>

            <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed mb-8">
              <T>
                Recorre mercados tradicionales, cocinas familiares y viñedos boutique en México con tarifas transparentes y anfitriones locales verificados.
              </T>
            </p>

            {/* Botones de acción */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#experiencias"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm shadow-md transition-all"
              >
                <T>Explorar rutas</T>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href={`/${locale}/cotizar`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-card border border-border hover:border-primary/50 text-foreground font-semibold text-sm transition-all"
              >
                <T>Armar viaje a medida</T>
              </Link>
            </div>

            {/* Indicadores de confianza */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-border w-full text-xs text-muted-foreground font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <T>Precios finales claros</T>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <T>Oaxaca · Valle de Guadalupe · CDMX · Yucatán</T>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Fotografía Editorial con tarjeta flotante */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/4.3] border border-border bg-muted">
              <img
                src="https://images.unsplash.com/photo-1653611540493-b3a896319fbf?q=80&w=2070&auto=format&fit=crop"
                alt="Destinos Claros — mesa gastronómica en Oaxaca, México"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              {/* Tarjeta flotante sobre la imagen */}
              <div className="absolute bottom-5 left-5 right-5 sm:left-6 sm:right-auto sm:max-w-xs glass-panel rounded-2xl p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary mb-1">
                  <T>Ruta destacada</T>
                </p>
                <p className="font-serif font-semibold text-foreground text-base leading-snug">
                  <T>Sabores de Oaxaca y talleres de cocina tradicional</T>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  <T>Grupos pequeños · Todo incluido</T>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
