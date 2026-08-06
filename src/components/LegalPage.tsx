"use client";
import { T } from "@/components/T";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

interface LegalPageProps {
  title: string;
  sections: {
    heading: string;
    content: string;
  }[];
}

export function LegalPage({ title, sections }: LegalPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      <Header />
      
      <main className="flex-1 pt-40 pb-40 relative z-10">
        <div className="container mx-auto px-6 lg:px-12 max-w-screen-xl">
          
          {/* =========================================================
              1. CABECERA PANORÁMICA (Ancho completo, evita cortes)
              ========================================================= */}
          <header className="mb-16 md:mb-24 border-b border-white/10 pb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-6 block border-l-2 border-primary pl-4">
              <T>Documento Legal</T>
            </span>
            {/* Al estar fuera de la columna lateral, el título tiene el 100% del ancho para respirar */}
            <h1 className="text-5xl md:text-5xl lg:text-[6rem] font-display font-black tracking-tighter text-white uppercase leading-[0.85] w-full">
              <T>{title}</T>
            </h1>
          </header>
          
          {/* =========================================================
              2. ESTRUCTURA DE LECTURA (Índice + Texto)
              ========================================================= */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
            
            {/* Lado Izquierdo: Índice "Tipo Expediente" (Sticky) */}
            <aside className="w-full lg:w-4/12 lg:sticky lg:top-40 h-fit z-20">
              <div className="bg-white/5 border border-white/10 p-8 md:p-10 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-8 border-b border-white/10 pb-4">
                  <T>Índice de Contenido</T>
                </p>
                <ul className="space-y-6">
                  {sections.map((section, idx) => (
                    <li key={idx}>
                      <a 
                        href={`#section-${idx}`}
                        className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 hover:text-primary transition-colors leading-relaxed block"
                      >
                        <T>{section.heading}</T>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Lado Derecho: Contenido Legal (Lectura limpia y holgada) */}
            <div className="w-full lg:w-8/12 pt-4">
              <div className="space-y-24">
                {sections.map((section, index) => (
                  <section key={index} id={`section-${index}`} className="scroll-mt-40">
                    
                    {/* Título de sección con numeración elegante */}
                    <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-8 tracking-tight uppercase flex items-center gap-4">
                      <span className="text-primary font-serif italic text-4xl font-light leading-none">
                        {(index + 1).toString().padStart(2, '0')}.
                      </span>
                      <T>{section.heading}</T>
                    </h2>
                    
                    {/* Texto con gran interlineado (leading-[2]) para no cansar la vista */}
                    <div className="text-white/70 font-sans text-base md:text-lg leading-[2] font-light whitespace-pre-wrap">
                      <T>{section.content}</T>
                    </div>

                  </section>
                ))}
              </div>
            </div>

          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}