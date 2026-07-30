"use client";
import { useLocale } from 'next-intl';
import { useState, useEffect } from "react";
import { ArrowRight, Trophy } from "lucide-react";
import Link from "next/link";
import { supabase } from '@/lib/supabase';
import { FifaExp } from "@/lib/types";
import { T } from "@/components/T";

export function FifaSection() {
  const [fifaExps, setFifaExps] = useState<FifaExp[]>([]);
  const [activeExpId, setActiveExpId] = useState<number | null>(null);
  const locale = useLocale();

  useEffect(() => {
    async function loadFifaData() {
      const { data, error } = await supabase
        .from('fifa_experiences_rutae')
        .select('*')
        .order('order_index', { ascending: true });
        
      if (error) console.error("Error al cargar experiencias FIFA:", error);

      if (data && data.length > 0) {
        setFifaExps(data);
        setActiveExpId(data[0].id); 
      }
    }
    loadFifaData();
  }, []);

  const activeExp = fifaExps.find(exp => exp.id === activeExpId);

  return (
    <section className="relative bg-background pt-32 pb-40 overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-20 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-screen-2xl">
        
        {/* Cabecera Editorial Asimétrica */}
        <div className="mb-24 md:mb-32 max-w-3xl">
          <div className="flex items-center gap-4 mb-8">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">
              <T>Acceso Reservado</T>
            </span>
          </div>
          <h2 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tight text-white leading-[0.85]">
            <T>El mundo</T><br/>
            <span className="text-white/30"><T>mira.</T></span><br/>
            <span className="font-serif italic text-primary normal-case tracking-normal text-5xl md:text-7xl">
              <T>Tú lo vives.</T>
            </span>
          </h2>
        </div>

        {/* Layout Brutalista: 7 Columnas Texto / 5 Columnas Imagen Fija */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start relative">
          
          {/* LADO IZQUIERDO: Menú Textual Masivo */}
          <div className="lg:col-span-7 flex flex-col border-t border-white/10">
            {fifaExps.map((exp, i) => (
              <button 
                key={exp.id}
                onMouseEnter={() => setActiveExpId(exp.id)}
                onClick={() => setActiveExpId(exp.id)} 
                className="group flex flex-col md:flex-row md:items-baseline gap-4 md:gap-8 py-10 border-b border-white/10 text-left transition-all hover:border-primary"
              >
                <span className={`text-4xl md:text-5xl font-serif italic transition-colors ${activeExpId === exp.id ? 'text-primary' : 'text-white/20 group-hover:text-white/40'}`}>
                  0{i + 1}
                </span>
                <span className={`text-3xl md:text-5xl font-display font-bold uppercase tracking-tight transition-colors ${activeExpId === exp.id ? 'text-white' : 'text-white/30 group-hover:text-white'}`}>
                  <T>{exp.title}</T>
                </span>
              </button>
            ))}
          </div>

          {/* LADO DERECHO: Pilar Fotográfico (Sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-40 h-[65vh] w-full relative border border-white/10 bg-black p-2 md:p-4">
            {activeExp && (
              <div key={activeExp.id} className="w-full h-full relative overflow-hidden animate-fade-in group">
                <img 
                  src={activeExp.image_url} 
                  alt={activeExp.title} 
                  className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-1000" 
                />
                
                {/* Overlay Oscuro para lectura */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                
                {/* Contenido flotando sobre la imagen */}
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 flex flex-col justify-end">
                  <h3 className="text-2xl font-display font-bold uppercase text-white mb-4 tracking-tight">
                    <T>{activeExp.subtitle}</T>
                  </h3>
                  <p className="text-white/60 font-sans text-sm leading-relaxed mb-8 border-l border-primary pl-4">
                    <T>{activeExp.description}</T>
                  </p>
                  
                  <Link href={`/${locale}/cotizar`} className="inline-flex items-center gap-4 text-[10px] font-bold text-white uppercase tracking-[0.3em] hover:text-primary transition-all w-fit">
                    <T>Solicitar Acceso</T> <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}