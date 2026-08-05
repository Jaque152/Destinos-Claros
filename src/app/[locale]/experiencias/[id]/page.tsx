"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from '@/lib/supabase';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Experience } from "@/lib/types"; 
import { T } from "@/components/T";
import { useT } from "@/hooks/useT";
import { useLocale } from 'next-intl';
import { Check, Minus, Plus, Loader2, MapPin, Clock, ArrowRight } from "lucide-react";

// ============================================================================
// WIDGET DE RESERVA (Sidebar Destacado)
// ============================================================================
interface WidgetProps {
  experience: Experience;
  selectedDate: string;
  setSelectedDate: (val: string) => void;
  people: number;
  setPeople: (val: number) => void;
  customDestination: string;
  setCustomDestination: (val: string) => void;
  isAdding: boolean;
  handleAddToCart: () => void;
  formatPrice: (price: number) => string;
  isPersonalized: boolean;
  phDestino: string;
}

const BookingWidget = ({
  experience, selectedDate, setSelectedDate, people, setPeople, 
  customDestination, setCustomDestination, isAdding, handleAddToCart, formatPrice, isPersonalized, phDestino
}: WidgetProps) => {
  const minDateStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  return (
    <div className="bg-[#0f0f0f] border border-white/10 shadow-2xl relative sticky top-32">
      {/* Línea de acento superior */}
      <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
      
      <div className="p-8 md:p-10 relative z-10 flex flex-col h-full">
        
        {/* Precio Destacado */}
        <div className="mb-10 border-b border-white/10 pb-8">
          <span className="text-[10px] font-bold text-white/50 uppercase tracking-[0.3em] block mb-3">
            <T>Inversión por persona</T>
          </span>
          <span className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight block">
            {formatPrice(experience.price)}
          </span>
          <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mt-3 block">
            <T>Impuestos Incluidos</T>
          </span>
        </div>

        {/* Campos de Selección Claros */}
        <div className="space-y-8 flex-1">
          
          {isPersonalized && (
            <div className="flex flex-col border-b border-white/20 pb-3 focus-within:border-white transition-colors">
              <label className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] mb-2"><T>Destino Específico</T></label>
              <input 
                type="text" value={customDestination} onChange={(e) => setCustomDestination(e.target.value)} 
                placeholder={phDestino}
                className="w-full bg-transparent font-sans text-white text-base placeholder:text-white/20 border-none focus:outline-none" 
              />
            </div>
          )}

          <div className="flex flex-col border-b border-white/20 pb-3 focus-within:border-white transition-colors">
            <label className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] mb-2"><T>Fecha de la Travesía</T></label>
            <input 
              type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} min={minDateStr} style={{ colorScheme: 'dark' }} 
              className="w-full bg-transparent font-sans text-white text-base border-none focus:outline-none [&::-webkit-calendar-picker-indicator]:invert hover:[&::-webkit-calendar-picker-indicator]:opacity-100 cursor-pointer" 
            />
          </div>

          <div className="flex flex-col">
            <label className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] mb-3"><T>Número de Plazas</T></label>
            <div className="flex items-center justify-between border border-white/20 h-14 bg-black/50 px-2">
              <button type="button" className="h-full w-12 flex items-center justify-center hover:bg-white/10 text-white transition-colors" onClick={() => setPeople(Math.max(1, people - 1))}><Minus className="w-4 h-4"/></button>
              <span className="font-display font-bold text-xl text-white">{people}</span>
              <button type="button" className="h-full w-12 flex items-center justify-center hover:bg-white/10 text-white transition-colors" onClick={() => setPeople(people + 1)}><Plus className="w-4 h-4"/></button>
            </div>
          </div>
        </div>

        {/* Botón de Acción */}
        <button 
          type="button"
          className="w-full bg-primary text-white hover:bg-white hover:text-black font-bold h-16 uppercase tracking-[0.3em] text-[10px] transition-colors flex items-center justify-center gap-4 disabled:opacity-50 mt-10"
          onClick={handleAddToCart}
          disabled={!selectedDate || isAdding || (isPersonalized && !customDestination.trim())}
        >
          {isAdding ? <Loader2 className="animate-spin w-4 h-4" /> : null}
          {isAdding ? <T>Procesando...</T> : <T>Asegurar Espacio</T>}
          {!isAdding && <ArrowRight className="w-4 h-4" />}
        </button>

      </div>
    </div>
  );
};

// ============================================================================
// PÁGINA DE DETALLE PRINCIPAL
// ============================================================================
export default function ExperienceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const locale = useLocale();
  const { addToCart } = useCart();
  const phDestino = useT("Ej. Oaxaca, Los Cabos, Tulum...");

  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [selectedDate, setSelectedDate] = useState("");
  const [people, setPeople] = useState(1);
  const [customDestination, setCustomDestination] = useState(""); 
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    async function loadFullDetail() {
      if (!params.id) return;
      setLoading(true);
      try {
        const { data: activity } = await supabase
          .from('activities_rutae')
          .select('*, categories:categories_rutae(name, slug)')
          .eq('id', params.id)
          .single();
        if (activity) setExperience(activity as Experience);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadFullDetail();
  }, [params.id]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 }).format(price);
  };

  const isPersonalized = experience?.plan_type === 'PERSONALIZADA';

  const handleAddToCart = () => {
    if (!experience || !selectedDate) return;
    if (isPersonalized && !customDestination.trim()) return;

    setIsAdding(true);
    const experienceToCart = isPersonalized ? { ...experience, destination: customDestination } : experience;

    addToCart({
      activityId: experience.id,
      experience: experienceToCart,
      date: selectedDate,
      people: people,
      pricePerPerson: Number(experience.price),
    });

    setTimeout(() => {
      setIsAdding(false);
      router.push(`/${locale}/carrito`);
    }, 500);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="w-12 h-12 animate-spin text-primary" />
    </div>
  );

  if (!experience) return null;

  const mainImage = experience.images?.length > 0 ? experience.images[0] : '/placeholder.jpg';

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
      <Header />
      
      <main className="flex-1 w-full relative z-10 pb-32">
        
        {/* CABECERA */}
        <header className="pt-40 lg:pt-48 pb-16 max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="inline-block text-[10px] font-bold text-primary uppercase tracking-[0.4em] border border-primary/30 px-4 py-1.5">
              <T>{experience.plan_type}</T>
            </span>
            <div className="flex items-center gap-2 text-[10px] font-bold text-white/60 uppercase tracking-widest border-l border-white/20 pl-4">
              <MapPin className="w-3 h-3 text-white" /> 
              {isPersonalized && customDestination ? customDestination : <T>{experience.destination}</T>}
            </div>
            {experience.logistics?.duracion_estimada && (
              <div className="flex items-center gap-2 text-[10px] font-bold text-white/60 uppercase tracking-widest border-l border-white/20 pl-4">
                <Clock className="w-3 h-3 text-white" /> 
                <T>{experience.logistics.duracion_estimada}</T>
              </div>
            )}
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-display font-bold uppercase tracking-tight text-white leading-[0.9] max-w-5xl">
            <T>{experience.title}</T>
          </h1>
        </header>

        {/* IMAGEN PRINCIPAL */}
        <figure className="w-full aspect-video md:aspect-[21/9] relative overflow-hidden bg-black mb-20 md:mb-32 border-y border-white/10">
          <img 
            src={mainImage} 
            alt={experience.title} 
            className="absolute inset-0 w-full h-full object-cover grayscale-[10%]" 
          />
        </figure>

        {/* ESTRUCTURA PRINCIPAL (Lectura + Sidebar) */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-16 xl:gap-24 items-start">
            
            {/* COLUMNA IZQUIERDA: CONTENIDO */}
            <div className="lg:col-span-7 space-y-24 w-full">
              
              {/* Historia / Descripción (Alto Contraste) */}
              <section>
                <h2 className="text-2xl font-display font-bold text-white mb-6 uppercase tracking-tight">
                  <T>El Relato</T>
                </h2>
                <div className="w-12 h-1 bg-primary mb-8" />
                <p className="text-white/90 font-sans text-lg leading-[1.8] font-light whitespace-pre-wrap">
                  <T>{experience.description}</T>
                </p>
              </section>

              {/* Itinerario */}
              {experience.suggested_route && experience.suggested_route.length > 0 && (
                <section>
                  <h2 className="text-2xl font-display font-bold text-white mb-6 uppercase tracking-tight">
                    <T>Secuencia de Expedición</T>
                  </h2>
                  <div className="w-12 h-1 bg-white/20 mb-8" />
                  
                  <div className="flex flex-col gap-8">
                    {experience.suggested_route.map((step, i) => (
                      <div key={i} className="flex gap-6 items-start bg-white/5 p-6 border border-white/5">
                        <span className="text-xl font-display font-bold text-primary shrink-0 mt-0.5">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <p className="text-white/90 font-sans text-base leading-relaxed">
                          <T>{step}</T>
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Logística (Cajas Distintivas) */}
              <section className="grid sm:grid-cols-2 gap-6">
                
                {/* Caja de Incluye */}
                {experience.included && experience.included.length > 0 && (
                  <div className="bg-white/5 border border-white/10 p-8">
                    <h3 className="text-xs font-bold uppercase text-white tracking-[0.3em] mb-8 flex items-center gap-3">
                      <Check className="w-4 h-4 text-primary" />
                      <T>Incluye</T>
                    </h3>
                    <ul className="space-y-4">
                      {experience.included.map((inc, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-primary rounded-full mt-2.5 shrink-0" />
                          <span className="text-sm font-sans text-white/80 leading-relaxed"><T>{inc}</T></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Caja de A Considerar */}
                {experience.logistics?.no_incluye && experience.logistics.no_incluye.length > 0 && (
                  <div className="bg-black border border-white/10 p-8">
                    <h3 className="text-xs font-bold uppercase text-white/50 tracking-[0.3em] mb-8 flex items-center gap-3">
                      <Minus className="w-4 h-4 text-white/30" />
                      <T>No Incluye</T>
                    </h3>
                    <ul className="space-y-4">
                      {experience.logistics.no_incluye.map((noInc, i) => (
                        <li key={i} className="flex items-start gap-3 opacity-60">
                          <div className="w-1 h-1 bg-white/30 rounded-full mt-2.5 shrink-0" />
                          <span className="text-sm font-sans text-white/70 leading-relaxed"><T>{noInc}</T></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </section>

            </div>

            {/* COLUMNA DERECHA: WIDGET DE RESERVA */}
            <aside className="lg:col-span-5 w-full">
              <BookingWidget 
                experience={experience} selectedDate={selectedDate} setSelectedDate={setSelectedDate} people={people} setPeople={setPeople}
                customDestination={customDestination} setCustomDestination={setCustomDestination}
                isAdding={isAdding} handleAddToCart={handleAddToCart} formatPrice={formatPrice} isPersonalized={isPersonalized} phDestino={phDestino}
              />
            </aside>
            
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}