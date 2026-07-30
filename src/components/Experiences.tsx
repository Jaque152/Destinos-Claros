"use client";
import { useLocale } from 'next-intl';
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { T } from "@/components/T";

const categoryCards = [
  {
    id: 1, number: "01", title: "Mercados y Fogones",
    description: "Inmersiones en la raíz. Sumérgete en los pasillos de los mercados, selecciona ingredientes de origen y cocina en fogones tradicionales.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop", 
    tag: "Descubrimiento", slug: "talleres-mercados"
  },
  {
    id: 2, number: "02", title: "Rutas de Herencia",
    description: "Expediciones para comprender un estado a través de su paladar. De la complejidad de los moles oaxaqueños a la pureza del Mayab.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop", 
    tag: "Inmersión", slug: "rutas-regionales"
  },
  {
    id: 3, number: "03", title: "Vino, Queso y Café",
    description: "El arte líquido. Recorre cafetales de altura en Veracruz, o degusta perfiles exclusivos en las casas boutique del Valle de Guadalupe.",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2000&auto=format&fit=crop", 
    tag: "Origen", slug: "rutas-vino-queso" 
  }
];

export function Experiences() {
  const locale = useLocale();
  return (
    <section id="experiencias" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-texture opacity-30 mix-blend-overlay pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 max-w-screen-2xl relative z-10">
        
        {/* ==========================================
            BLOQUE 1: METODOLOGÍA (Sticky Asimétrico)
            ========================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-40">
          
          <div className="lg:col-span-5 lg:sticky lg:top-40 h-fit">
            <span className="block text-[10px] font-bold text-white/40 tracking-[0.4em] uppercase mb-6">
              <T>Metodología</T>
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight text-white leading-[0.9] mb-8">
              <T>El Método</T><br/><span className="text-primary"><T>Rutae</T></span>
            </h2>
            <p className="font-serif italic text-white/50 text-xl leading-relaxed max-w-sm">
              <T>No empaquetamos viajes; orquestamos expediciones.</T>
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-24 pt-10">
            <div className="relative pl-10 border-l border-white/10">
              <span className="absolute -left-[30px] top-0 text-6xl font-serif italic text-white/10 leading-none">01</span>
              <h3 className="text-2xl font-display font-bold text-white uppercase tracking-tight mb-4"><T>La Cava</T></h3>
              <p className="text-white/60 font-sans text-base leading-relaxed">
                <T>Navega por nuestra colección. Desde una mañana en mercados históricos hasta expediciones de 7 días descubriendo los secretos del cacao.</T>
              </p>
            </div>
            <div className="relative pl-10 border-l border-white/10">
              <span className="absolute -left-[30px] top-0 text-6xl font-serif italic text-white/10 leading-none">02</span>
              <h3 className="text-2xl font-display font-bold text-white uppercase tracking-tight mb-4"><T>El Maridaje</T></h3>
              <p className="text-white/60 font-sans text-base leading-relaxed">
                <T>Un curador local ajustará los tiempos y preferencias a tu ritmo. Abrimos las puertas cerradas al turismo masivo.</T>
              </p>
            </div>
            <div className="relative pl-10 border-l border-white/10">
              <span className="absolute -left-[30px] top-0 text-6xl font-serif italic text-white/10 leading-none">03</span>
              <h3 className="text-2xl font-display font-bold text-white uppercase tracking-tight mb-4"><T>La Degustación</T></h3>
              <p className="text-white/60 font-sans text-base leading-relaxed">
                <T>Siéntate a la mesa. Comparte jornadas con productores y mayoras, llevándote a casa una comprensión absoluta de nuestra herencia.</T>
              </p>
            </div>
          </div>
        </div>

        {/* ==========================================
            BLOQUE 2: CATÁLOGO (Grids Superpuestos)
            ========================================== */}
        <div className="pt-20">
          <div className="flex justify-between items-end mb-24 border-b border-white/10 pb-12">
            <h2 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tight text-white">
              <T>Colección de</T> <span className="text-primary"><T>Origen.</T></span>
            </h2>
            <Link href={`/${locale}/experiencias`} className="hidden md:flex items-center gap-3 text-white/50 hover:text-white transition-colors uppercase tracking-[0.3em] text-[10px] font-bold">
              <T>Ver Carta Completa</T> <ArrowRight className="w-4 h-4 text-primary" />
            </Link>
          </div>

          <div className="flex flex-col gap-32">
            {categoryCards.map((cat, index) => (
              <div key={cat.id} className="grid grid-cols-1 lg:grid-cols-12 relative items-center">
                
                {/* Fotografía - Ocupa 8 columnas */}
                <div className={`w-full h-[50vh] lg:h-[70vh] relative z-0 ${index % 2 === 1 ? 'lg:col-span-8 lg:col-start-5' : 'lg:col-span-8 lg:col-start-1'}`}>
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000" />
                </div>

                {/* Caja de Texto - Se superpone (mordiendo a la imagen) */}
                <div className={`relative z-10 bg-background border border-white/10 p-10 md:p-16 shadow-2xl -mt-20 lg:mt-0 ${index % 2 === 1 ? 'lg:col-span-6 lg:col-start-1 lg:-mr-24' : 'lg:col-span-6 lg:col-start-7 lg:-ml-24'}`}>
                  <span className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-4 block">
                    {cat.number} — <T>{cat.tag}</T>
                  </span>
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 uppercase tracking-tight leading-[0.9]">
                    <T>{cat.title}</T>
                  </h3>
                  <p className="text-base text-white/60 font-sans leading-relaxed mb-10">
                    <T>{cat.description}</T>
                  </p>
                  <Link href={`/${locale}/experiencias?categoria=${cat.slug}`} className="inline-flex items-center gap-4 text-[10px] font-bold text-white uppercase tracking-[0.3em] hover:text-primary transition-all group">
                    <T>Degustar Ruta</T> <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}