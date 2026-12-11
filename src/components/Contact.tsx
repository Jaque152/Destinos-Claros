"use client";
import { T } from "@/components/T";
import { useState } from "react";
import { ArrowRight, Loader2, Check, AlertCircle, Mail, Clock } from "lucide-react";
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
        // Optimizado para Supabase multi-marca: reutiliza `contact_messages_rutae` con columna `brand`
        const { error: dbError } = await supabase.from("contact_messages_rutae").insert([
          {
            brand: "destinos_claros",
            full_name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
          }
        ]);
        if (dbError) console.error("BD Error:", dbError.message);
      } catch (e) { console.error("Fallo BD."); }

      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "CONTACT",
          locale,
          brand: "destinos_claros",
          customerName: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        })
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

  const inputStyles = "w-full bg-background border border-border rounded-xl px-4 py-3.5 text-sm md:text-base text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all";

  return (
    <section id="contacto" className="relative bg-background py-20 md:py-28 border-t border-border">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              <T>Contacto directo</T>
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold text-foreground leading-tight mb-5">
              <T>Planeemos tu próxima</T> <span className="text-primary italic font-normal"><T>ruta</T></span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              <T>
                Cuéntanos qué destinos te interesan, cuántas personas viajan y qué te gustaría probar. Te enviaremos una propuesta clara en menos de 24 horas.
              </T>
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border">
                <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium"><T>Correo electrónico</T></p>
                  <a href="mailto:hello@destinosclaros.com.mx" className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
                    hello@destinosclaros.com.mx
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border">
                <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium"><T>Tiempo de respuesta</T></p>
                  <p className="text-sm font-semibold text-foreground">
                    <T>Menos de 24 horas hábiles</T>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitStatus === 'success' ? (
              <div className="bg-card border border-border rounded-3xl p-10 md:p-14 text-center shadow-sm">
                <div className="w-14 h-14 rounded-full bg-secondary text-primary flex items-center justify-center mx-auto mb-6">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-3xl font-serif font-semibold text-foreground mb-3">
                  <T>¡Mensaje recibido!</T>
                </h3>
                <p className="text-muted-foreground mb-8 text-base">
                  <T>Nuestro equipo de Destinos Claros ya está revisando tu solicitud para responderte pronto.</T>
                </p>
                <button
                  onClick={() => setSubmitStatus('idle')}
                  className="px-6 py-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground text-xs font-semibold transition-colors"
                >
                  <T>Enviar otro mensaje</T>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col gap-6">
                {submitStatus === 'error' && (
                  <div className="text-red-700 flex gap-3 items-center bg-red-50 p-4 rounded-xl border border-red-200 text-sm font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-foreground/80 mb-2">
                    <T>Nombre completo</T>
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputStyles}
                    placeholder={locale === 'en' ? 'Your name' : 'Tu nombre'}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-2">
                      <T>Correo electrónico</T>
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputStyles}
                      placeholder="correo@ejemplo.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-2">
                      <T>Teléfono o WhatsApp</T>
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={inputStyles}
                      placeholder="+52 55 0000 0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/80 mb-2">
                    <T>¿Qué experiencia tienes en mente?</T>
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className={`${inputStyles} resize-none`}
                    placeholder={locale === 'en' ? 'Tell us your dates, group size, and destinations...' : 'Cuéntanos fechas tentativas, número de personas y destinos...'}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-md"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : <T>Enviar mensaje</T>}
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
