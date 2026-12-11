"use client";
import { useLocale } from 'next-intl';
import { ArrowRight, SlidersHorizontal, MapPin, Headphones, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { T } from "@/components/T";

export function Pricing() {
  const locale = useLocale();

  const benefits = [
    {
      icon: SlidersHorizontal,
      title: "Hecho a tu ritmo",
      description: "Ajustamos cada recorrido a tus preferencias gastronómicas, tiempos y presupuesto."
    },
    {
      icon: MapPin,
      title: "Lugares auténticos",
      description: "Desde puestos tradicionales con historia hasta mesas de autor lejos de las rutas saturadas."
    },
    {
      icon: Headphones,
      title: "Acompañamiento real",
      description: "Atención directa antes y durante tu viaje para resolver cualquier cambio al momento."
    },
    {
      icon: ShieldCheck,
      title: "Cuentas claras",
      description: "Cotizaciones desglosadas y precios finales visibles desde el primer momento."
    }
  ];

  return (
    <section id="precios" className="py-16 md:py-24 bg-background relative">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

        <div className="bg-secondary/45 border border-border rounded-[2rem] p-8 md:p-14 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Cabecera Izquierda */}
            <div className="lg:col-span-5">
              <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                <T>Nuestra promesa</T>
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-semibold text-foreground leading-tight mb-5">
                <T>¿Por qué elegir</T> <span className="text-primary italic font-normal">Destinos Claros</span>?
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                <T>
                  Creemos que planear un viaje gastronómico debe ser tan disfrutable como sentarse a la mesa: información honesta, anfitriones locales y cero cargos sorpresa.
                </T>
              </p>
              <Link
                href={`/${locale}/cotizar`}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm shadow-md transition-all"
              >
                <T>Solicitar cotización</T>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Grid 2x2 de Beneficios */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {benefits.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-primary/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                      <T>{item.title}</T>
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <T>{item.description}</T>
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
