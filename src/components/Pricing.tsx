"use client";
import { useLocale } from 'next-intl';
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { T } from "@/components/T";

export function Pricing() {
  const locale = useLocale();

  const benefits = [
    {
      title: "Cero Moldes",
      description: "Diseño milimétrico que se adapta a tu paladar y nivel de exigencia. Nada prefabricado."
    },
    {
      title: "Sabor Puro",
      description: "Del taco de banqueta a la mesa Michelin. Curaduría que huye de las trampas turísticas."
    },
    {
      title: "Concierge ",
      description: "Un curador privado orquestando tu logística en tiempo real, desde tu llegada."
    },
    {
      title: "Claridad",
      description: "Sin tarifas ocultas. Estructura transparente desde el primer trazo de tu viaje."
    }
  ];

  return (
    <section id="precios" className="py-32 bg-background relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 max-w-screen-2xl relative z-10">
        
        {/* Cabecera Centrada de Alto Impacto */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <span className="block text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-8">
            <T>Hospitalidad de Alto Nivel</T>
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tight text-white mb-10 leading-[0.9]">
            <T>El Sello</T> <span className="text-primary"><T>Rutae</T></span>
          </h2>
          <p className="text-lg text-white/60 font-sans leading-relaxed font-light">
            <T>No vendemos itinerarios ni empaquetamos destinos; curamos expediciones sensoriales para que tu única ocupación sea el deleite.</T>
          </p>
        </div>

        {/* Columnas Arquitectónicas (4 Bloques) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 mb-24">
          {benefits.map((item, i) => (
            <div key={i} className="flex flex-col border-t border-white/20 pt-8 hover:border-primary transition-colors group">
              <span className="text-white/20 font-serif italic text-4xl mb-6 block leading-none group-hover:text-primary transition-colors">
                0{i + 1}
              </span>
              <h3 className="text-xl font-display font-bold uppercase tracking-tight text-white mb-4">
                <T>{item.title}</T>
              </h3>
              <p className="text-white/50 font-sans text-sm leading-relaxed">
                <T>{item.description}</T>
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link href={`/${locale}/cotizar`} className="inline-flex items-center justify-center gap-6 text-[10px] font-bold text-background bg-white hover:bg-primary transition-colors uppercase tracking-[0.4em] h-16 px-16 border border-transparent hover:border-primary">
            <T>Diseñar Menú de Viaje</T>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}