"use client";
import { T } from "@/components/T";
import { useState } from "react";
import { ArrowRight, Loader2, Check, AlertCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLocale } from 'next-intl';

export function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const locale = useLocale();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');
    
    try {
      try {
        const { error: dbError } = await supabase.from("contact_messages_rutae").insert([
          { full_name: formData.name, email: formData.email, phone: formData.phone, message: formData.message }
        ]);
        if (dbError) console.error("BD Error:", dbError.message);
      } catch (e) { console.error("Fallo BD."); }
      
      const res = await fetch("/api/send", { 
        method: "POST", headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ type: "CONTACT", locale, customerName: formData.name, email: formData.email, phone: formData.phone, message: formData.message }) 
      });

      if (!res.ok) throw new Error("Fallo en la API de correos");

      setSubmitStatus('success');
      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch (err: unknown) {
      setErrorMessage(locale === 'en' ? `Error: Could not send message.` : `Error: No se pudo enviar tu mensaje.`);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // CLASES CORREGIDAS: font-sans, tamaño moderado, px-4 para la "J", pb-5 para la "g", y leading-relaxed.
  const inputStyles = "w-full bg-transparent border-b border-white/20 px-4 pt-4 pb-5 text-base md:text-lg font-sans font-light text-white placeholder:text-white/10 focus:border-primary outline-none transition-colors rounded-none leading-relaxed";

  return (
    <section id="contacto" className="relative bg-background pt-32 pb-40 border-t border-white/5">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      <div className="container mx-auto px-6 lg:px-12 max-w-screen-xl relative z-10">
        
        <div className="mb-20 md:mb-32">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-6 block border-l-2 border-primary pl-4">
            <T>Concierge</T>
          </span>
          <h2 className="text-6xl md:text-8xl lg:text-[8rem] font-display font-bold uppercase text-white tracking-tighter leading-[0.85] mb-8">
            <T>INICIA TU</T><br/><span className="text-primary"><T>TRAVESÍA.</T></span>
          </h2>
          <p className="text-white/50 font-sans text-xl md:text-2xl max-w-2xl font-light">
            <T>Comparte las notas de tu paladar. Nuestro equipo de curaduría trazará una propuesta en menos de 24 horas.</T>
          </p>
        </div>

        {submitStatus === 'success' ? (
          <div className="border border-white/10 p-16 md:p-24 text-center bg-black shadow-2xl">
            <Check className="w-16 h-16 text-primary mx-auto mb-10" />
            <h3 className="text-5xl font-display font-bold uppercase text-white mb-6 tracking-tight"><T>Mesa Reservada.</T></h3>
            <p className="text-white/50 mb-12 text-lg font-light"><T>Tu solicitud está en manos de nuestro curador gastronómico.</T></p>
            <button onClick={() => setSubmitStatus('idle')} className="text-[10px] uppercase tracking-[0.3em] text-white hover:text-primary font-bold border-b border-white hover:border-primary pb-1 transition-colors">
              <T>Nueva Solicitud</T>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-20 md:gap-28">
            
            {submitStatus === 'error' && (
               <div className="text-red-400 flex gap-4 items-center bg-red-500/10 p-6 border border-red-500/20 text-xs font-bold uppercase tracking-widest"><AlertCircle className="w-4 h-4"/>{errorMessage}</div>
            )}

            <div className="group">
              <label className="block text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mb-2 pl-4"><T>Nombre Completo</T></label>
              <input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputStyles} placeholder="JOHN DOE" />
            </div>

            <div className="grid md:grid-cols-2 gap-20 md:gap-24">
              <div className="group">
                <label className="block text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mb-2 pl-4"><T>Correo Electrónico</T></label>
                <input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputStyles} placeholder="HELLO@MAIL.COM" />
              </div>
              <div className="group">
                <label className="block text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mb-2 pl-4"><T>Teléfono</T></label>
                <input required type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputStyles} placeholder="+52" />
              </div>
            </div>

            <div className="group">
              <label className="block text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mb-2 pl-4"><T>Visión Sensorial</T></label>
              <textarea required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={3} className={`${inputStyles} resize-none min-h-[120px]`} placeholder={locale === 'en' ? 'YOUR EXPECTATIONS...' : 'TUS EXPECTATIVAS...'} />
            </div>

            <div className="flex justify-end pt-8 border-t border-white/10">
              <button type="submit" disabled={isSubmitting} className="bg-primary hover:bg-white text-white hover:text-black font-bold text-[10px] uppercase tracking-[0.4em] px-16 h-20 transition-colors flex items-center justify-center gap-6 disabled:opacity-50 w-full md:w-auto">
                {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : <T>Orquestar Viaje</T>}
                {!isSubmitting && <ArrowRight className="w-5 h-5" />}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}