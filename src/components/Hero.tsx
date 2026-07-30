"use client";
import { MoveDown } from "lucide-react";
import { useLocale } from 'next-intl';
import { T } from "@/components/T";

export function Hero() {
  const locale = useLocale();

  return (
    <section className="relative h-screen w-full flex flex-col justify-end overflow-hidden bg-background">
      
      {/* Fondo Fotográfico: Moody Fine Dining / Alta Gastronomía */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074&auto=format&fit=crop" 
          alt="Alta Gastronomía Rutae" 
          className="w-full h-full object-cover scale-105"
          style={{ animation: 'panImage 30s ease-in-out forwards' }}
        />
        {/* Gradientes oscuros para fusionar la foto con el fondo Piedra Volcánica */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-50" />
      </div>

      <style jsx>{`
        @keyframes panImage {
          0% { transform: scale(1.05) translate(0, 0); }
          100% { transform: scale(1.1) translate(-1%, 2%); }
        }
      `}</style>

      {/* Contenido Editorial Asimétrico */}
      <div className="relative z-10 w-full px-6 lg:px-12 max-w-screen-2xl mx-auto pb-24 md:pb-32">
        <div className="max-w-4xl border-l-2 border-primary pl-6 md:pl-10">
          
          <span className="block text-[10px] md:text-xs font-bold text-white/50 tracking-[0.4em] uppercase mb-8 animate-fade-in">
            <T>Colección de Experiencias</T>
          </span>
          
          <h1 className="text-white text-6xl md:text-8xl lg:text-[10rem] font-serif font-black uppercase leading-[0.85] tracking-tight animate-fade-in">
            RUTAE<span className="text-primary">.</span>
          </h1>
          
          <p className="mt-8 font-sans text-white/70 text-lg md:text-xl max-w-xl leading-relaxed animate-fade-in font-light">
            <T>El origen del sabor trazado en expediciones auténticas. Redefiniendo la alta gastronomía en México.</T>
          </p>

        </div>
      </div>

      {/* Indicador de Scroll Minimalista */}
      <div className="absolute bottom-10 right-6 md:right-12 z-20 flex flex-col items-center gap-4 text-white/40 hover:text-white transition-colors cursor-pointer">
        <a href="#experiencias" className="flex flex-col items-center gap-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] origin-center -rotate-90 mb-6">
            <T>Explorar</T>
          </span>
          <MoveDown className="w-4 h-4 animate-bounce" strokeWidth={1} />
        </a>
      </div>

    </section>
  );
}