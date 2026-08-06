"use client";

import { useLocale } from 'next-intl';
import { useState, useEffect } from "react";
import { ArrowRight, Trophy, Check } from "lucide-react";
import Link from "next/link";
import { supabase } from '@/lib/supabase';
import { FifaExp } from "@/lib/types";
import { T } from "@/components/T";

export function FifaSection() {
  const [fifaExps, setFifaExps] = useState<FifaExp[]>([]);
  const locale = useLocale();

  useEffect(() => {
    async function loadFifaData() {
      // Apuntamos a la nueva tabla definida en la BD: fifa_experiences_rutae
      const { data, error } = await supabase
        .from('fifa_experiences_rutae')
        .select('*')
        .order('order_index', { ascending: true });
        
      if (error) console.error("Error al cargar experiencias FIFA:", error);

      if (data && data.length > 0) {
        setFifaExps(data);
      }
    }
    loadFifaData();
  }, []);

  return (
    <section className="relative bg-background pt-32 pb-40 overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-20 pointer-events-none" />

      {/* =========================================================
          CABECERA CENTRADA Y MASIVA
          ========================================================= */}
      <div className="max-w-5xl mx-auto px-6 lg:px-12 mb-32 text-center relative z-10">
        <div className="flex items-center justify-center gap-4 mb-8">
          <Trophy className="w-4 h-4 text-primary" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">
            <T>Acceso Reservado</T>
          </span>
        </div>
        <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-serif font-black uppercase tracking-tighter text-white leading-[0.85]">
          MUNDIAL<span className="text-primary">.</span>
        </h2>
        <p className="text-xl md:text-2xl text-white/50 font-sans max-w-2xl mx-auto leading-relaxed font-light mt-10">
          <T>El mundo mira. Tú lo vives. Accesos exclusivos y hospitalidad de alto nivel.</T>
        </p>
      </div>

      {/* =========================================================
          LISTADO EDITORIAL (Toda la información 100% visible)
          ========================================================= */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-screen-2xl">
        <div className="flex flex-col gap-32 md:gap-48">
          {fifaExps.map((exp, i) => {
            // Alternamos el orden de la imagen para crear asimetría visual
            const isEven = i % 2 === 0;

            return (
              <article key={exp.id} className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 group">
                
                {/* BLOQUE DE FOTOGRAFÍA */}
                <div className={`w-full lg:w-[50%] h-[50vh] lg:h-[70vh] relative overflow-hidden bg-black ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="absolute inset-0 bg-background/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                  <img 
                    src={exp.image_url} 
                    alt={exp.title} 
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-[1.5s]" 
                  />
                </div>

                {/* BLOQUE DE TEXTO (Información Expuesta) */}
                <div className={`w-full lg:w-[50%] relative flex flex-col justify-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  
                  {/* Marca de Agua Numérica */}
                  <span className="text-[10rem] lg:text-[14rem] font-serif italic text-white/5 leading-none absolute top-0 left-0 -translate-x-12 -translate-y-16 select-none pointer-events-none z-0">
                    0{i + 1}
                  </span>

                  <div className="relative z-10">
                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-6">
                      <T>{exp.subtitle}</T>
                    </h4>
                    
                    <h3 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight text-white mb-8 leading-[0.9]">
                      <T>{exp.title}</T>
                    </h3>
                    
                    <p className="text-white/70 font-sans text-base md:text-lg leading-[1.8] mb-12 font-light max-w-xl">
                      <T>{exp.description}</T>
                    </p>
                    
                    {/* Lista de Items (Siempre visible) */}
                    {exp.items && exp.items.length > 0 && (
                      <div className="bg-white/5 border border-white/10 p-8 md:p-10 mb-12">
                        <h5 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] mb-8">
                          <T>Beneficios Exclusivos</T>
                        </h5>
                        <ul className="flex flex-col gap-6">
                          {exp.items.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-4">
                              <Check className="w-4 h-4 text-primary shrink-0 mt-1" />
                              <span className="text-sm font-sans text-white/80 leading-relaxed"><T>{item}</T></span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <Link href={`/${locale}/cotizar`} className="inline-flex items-center gap-6 text-[10px] font-bold text-white uppercase tracking-[0.4em] hover:text-primary transition-all group/btn border-b border-transparent hover:border-primary pb-2 w-fit">
                      <T>Solicitar Acceso VIP</T> <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                    </Link>
                  </div>

                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}