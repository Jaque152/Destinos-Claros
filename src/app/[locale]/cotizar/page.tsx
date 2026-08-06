"use client";
import { useLocale } from 'next-intl';
import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { T } from "@/components/T";
import { useT } from "@/hooks/useT";
import { Loader2, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { supabase } from '@/lib/supabase';

const BUDGET_OPTIONS = ["Menos de $10,000 MXN", "$10,000 - $25,000 MXN", "$25,000 - $50,000 MXN", "$50,000 - $100,000 MXN", "Más de $100,000 MXN"];

function TranslatedOption({ value }: { value: string }) {
  const translatedText = useT(value);
  return <option value={value} className="bg-background text-white">{translatedText}</option>;
}

export default function CotizarPage() {
  const locale = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({ destination: "", startDate: "", travelers: 2, budget: "", requirements: "", firstName: "", lastName: "", email: "", phone: "" });

  const phDestination = useT("Ej: Oaxaca, Riviera Maya...");
  const phRequirements = useT("Escribe aquí tu visión...");
  const phSelectRange = useT("Seleccionar rango...");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.destination || !formData.startDate || !formData.email || !formData.firstName || !formData.phone) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const customer_name = `${formData.firstName} ${formData.lastName}`.trim();
      try {
        await supabase.from('custom_quotes_rutae').insert([{
            customer_name, customer_email: formData.email, phone: formData.phone, destination: formData.destination,
            start_date: formData.startDate, pax_qty: formData.travelers, budget: formData.budget, special_requests: formData.requirements, status: 'pending'
        }]);
      } catch(e) {}

      const res = await fetch('/api/send', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'QUOTE', locale, email: formData.email, phone: formData.phone, customerName: customer_name, destination: formData.destination,
          budget: formData.budget, startDate: formData.startDate, travelers: formData.travelers, message: formData.requirements || "Curaduría Privada."
        }),
      });

      if (!res.ok) throw new Error("Fallo al enviar correo");
      setShowSuccess(true);
    } catch (error: unknown) {
      setErrorMessage(locale === 'en' ? `Error: Could not send request.` : `Error: No se pudo enviar la solicitud.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const minDateStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  
  // CLASES CORREGIDAS
  const inputClass = "w-full bg-transparent border-b border-white/20 px-4 pt-4 pb-5 text-base md:text-lg font-sans font-light text-white placeholder:text-white/20 focus:border-primary outline-none rounded-none transition-colors leading-relaxed";
  const labelClass = "block text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mb-2 pl-4";

  if (showSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
        <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
        <Header />
        <main className="flex-1 pt-40 pb-32 flex items-center justify-center px-6 relative z-10">
          <div className="max-w-3xl w-full border border-white/10 bg-white/5 p-16 md:p-24 text-center shadow-2xl backdrop-blur-sm">
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-10" strokeWidth={1} />
            <h1 className="text-5xl lg:text-7xl font-display font-bold uppercase tracking-tight mb-8 text-white"><T>Visión Recibida.</T></h1>
            <p className="text-white/60 font-sans mb-16 text-lg md:text-xl leading-relaxed font-light">
              <T>Tu solicitud está en manos de nuestros curadores.</T> <T>Hemos enviado una confirmación a</T> <strong className="text-white font-bold">{formData.email}</strong>.
            </p>
            <Link href={`/${locale}/`} className="inline-flex items-center justify-center h-16 px-12 bg-white text-black font-bold tracking-[0.3em] uppercase hover:bg-primary hover:text-white transition-colors text-[10px] group">
              <T>Volver a Portada</T> <ArrowRight className="w-4 h-4 ml-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      <Header />
      <main className="flex-1 pt-40 pb-40 relative z-10">
        <section className="container mx-auto px-6 lg:px-12 max-w-screen-xl mb-24 md:mb-32">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-8 block border-l-2 border-primary pl-4"><T>Curaduría Privada</T></span>
          <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-display font-bold tracking-tighter text-white uppercase leading-[0.85] mb-12">DISEÑO DE<br/><span className="text-primary"><T>ORIGEN.</T></span></h1>
          <p className="text-xl md:text-2xl text-white/50 font-sans max-w-2xl leading-relaxed font-light"><T>Comparte tu visión. Nuestros curadores orquestarán un itinerario exclusivo donde cada detalle lleve tu firma.</T></p>
        </section>

        <section className="container mx-auto px-6 lg:px-12 max-w-screen-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-24 md:gap-32">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 border-b border-white/10 pb-4 mb-16"><T>1. Proyección de Ruta</T></h2>
              <div className="grid lg:grid-cols-2 gap-16 md:gap-24">
                <div className="lg:col-span-2 group"><label className={labelClass}><T>¿A dónde deseas viajar? *</T></label><input value={formData.destination} onChange={(e) => setFormData({ ...formData, destination: e.target.value })} placeholder={phDestination} required className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Fecha de Inicio *</T></label><input type="date" style={{ colorScheme: 'dark' }} value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} min={minDateStr} required className={`${inputClass} [&::-webkit-calendar-picker-indicator]:invert opacity-50 focus:opacity-100 cursor-pointer`} /></div>
                <div className="group"><label className={labelClass}><T>Viajeros</T></label><input type="number" value={formData.travelers || ''} onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value) || 1 })} min={1} className={inputClass} placeholder="2" /></div>
                <div className="lg:col-span-2 group"><label className={labelClass}><T>Presupuesto Estimado</T></label><select value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} className={`${inputClass} cursor-pointer appearance-none`}><option value="" disabled className="text-white/20">{phSelectRange}</option>{BUDGET_OPTIONS.map((o) => <TranslatedOption key={o} value={o} />)}</select></div>
                <div className="lg:col-span-2 group"><label className={labelClass}><T>Visión Sensorial</T></label><textarea value={formData.requirements} onChange={(e) => setFormData({ ...formData, requirements: e.target.value })} placeholder={phRequirements} rows={3} className={`${inputClass} resize-none min-h-[120px]`} /></div>
              </div>
            </div>

            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 border-b border-white/10 pb-4 mb-16"><T>2. Firma y Contacto</T></h2>
              <div className="grid md:grid-cols-2 gap-16 md:gap-24">
                <div className="group"><label className={labelClass}><T>Nombre</T></label><input value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} required className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Apellidos</T></label><input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Correo Electrónico</T></label><input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Teléfono</T></label><input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required className={inputClass} /></div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 mt-10">
              <div className="max-w-md">
                {errorMessage && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 mb-6 text-xs font-bold uppercase tracking-widest flex items-start gap-3"><AlertCircle className="w-4 h-4 shrink-0" /><span>{errorMessage}</span></div>}
                <p className="text-white/40 font-sans text-sm leading-relaxed"><T>Nuestro equipo te contactará en menos de 24 horas.</T> ¿Ya tienes un folio? <Link href={`/${locale}/pago-folio`} className="text-white hover:text-primary transition-colors border-b border-white hover:border-primary"><T>Liquídalo aquí.</T></Link></p>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full md:w-auto h-16 px-12 bg-primary hover:bg-white text-white hover:text-black font-bold tracking-[0.3em] uppercase text-[10px] transition-all disabled:opacity-50 flex items-center justify-center gap-4">
                {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : <T>Orquestar Viaje</T>}
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
}