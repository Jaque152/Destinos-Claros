"use client";

import { useLocale } from 'next-intl';
import { useState, Suspense, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Check, Loader2, User, MapPin, CreditCard, ShieldCheck } from "lucide-react";
import { T } from "@/components/T";
import { useT } from "@/hooks/useT";

function CheckoutContent() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const finalTotal = cart.total;
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [contactInfo, setContactInfo] = useState({ firstName: "", lastName: "", email: "", phone: "" });
  
  const [billingInfo, setBillingInfo] = useState({ pais: "", direccion: "", localidad: "", estado: "", codigo_postal: "" });
  const [addNotes, setAddNotes] = useState(false);
  const [orderNotes, setOrderNotes] = useState("");
  const [cardInfo, setCardInfo] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const locale = useLocale();

  useEffect(() => {
    const savedData = sessionStorage.getItem("rutae_temp_contact");
    if (savedData) {
      const { nombre, email, folio } = JSON.parse(savedData);
      setContactInfo(prev => ({ ...prev, firstName: nombre, email: email }));
      setOrderNotes(`Folio: ${folio}`);
      setAddNotes(true);
      sessionStorage.removeItem("rutae_temp_contact"); 
    }
  }, []);

  const formatPrice = (price: number) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(price);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale, contactInfo, billingInfo, orderNotes: addNotes ? orderNotes : null, cart, cardInfo, formattedTotal: formatPrice(finalTotal) })
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Error procesando el pago");
      setShowSuccess(true);
      clearCart();
    } catch (error: unknown) {
      alert(`Error: ${error instanceof Error ? error.message : "Error desconocido"}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const isFormValid = contactInfo.firstName && contactInfo.email && contactInfo.phone && billingInfo.pais && billingInfo.direccion && billingInfo.localidad && billingInfo.codigo_postal && cardInfo.number.length >= 15 && cardInfo.name && cardInfo.expiry.length === 5 && cardInfo.cvv.length >= 3 && cart.items.length > 0;

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.slice(0, 4);
    if (val.length > 2) val = `${val.slice(0, 2)}/${val.slice(2)}`;
    setCardInfo({ ...cardInfo, expiry: val });
  };

  const inputClass = "w-full h-14 border-0 border-b border-white/20 bg-transparent focus-visible:ring-0 focus-visible:border-primary rounded-none px-0 font-sans text-lg text-white placeholder:text-white/20 transition-colors";
  const labelClass = "text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-2 block";

  if (showSuccess) {
    return (
      <main className="flex-1 pt-40 pb-32 flex items-center justify-center px-6 relative z-10">
        <div className="max-w-2xl w-full text-center bg-black border border-white/10 p-16 shadow-2xl">
          <Check className="w-16 h-16 text-primary mx-auto mb-10" />
          <h1 className="text-5xl font-display font-bold uppercase tracking-tight mb-6 text-white"><T>Mesa Reservada.</T></h1>
          <p className="text-white/60 font-sans font-light mb-12 text-lg"><T>Tu pago ha sido procesado vía Etomin. Tu concierge se pondrá en contacto en breve.</T></p>
          <Link href={`/${locale}/`} className="inline-flex items-center justify-center w-full h-16 bg-white hover:bg-primary text-black hover:text-white font-bold uppercase tracking-[0.3em] text-[10px] transition-colors"><T>Volver a Portada</T></Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 pt-32 pb-32 relative z-10">
      <div className="container mx-auto px-6 lg:px-12 max-w-screen-xl">
        <div className="mb-20">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-6 block border-l-2 border-primary pl-4"><T>Paso Final</T></span>
          <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white uppercase leading-[0.85]"><T>FIRMA &</T><br/><span className="text-white/30"><T>ACCESO.</T></span></h1>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          <div className="lg:col-span-7 xl:col-span-8 space-y-20">
            
            {/* Panel de Contacto */}
            <div className="border-t border-white/10 pt-10">
              <h2 className="text-2xl font-display font-bold uppercase tracking-tight text-white mb-10 flex items-center gap-4"><User className="text-primary w-5 h-5"/><T>Datos del Titular</T></h2>
              <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
                <div className="group"><label className={labelClass}><T>Nombre</T></label><input value={contactInfo.firstName} onChange={(e)=>setContactInfo({...contactInfo, firstName:e.target.value})} required className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Apellidos</T></label><input value={contactInfo.lastName} onChange={(e)=>setContactInfo({...contactInfo, lastName:e.target.value})} className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Email</T></label><input type="email" value={contactInfo.email} onChange={(e)=>setContactInfo({...contactInfo, email:e.target.value})} required className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Teléfono</T></label><input type="tel" value={contactInfo.phone} onChange={(e)=>setContactInfo({...contactInfo, phone:e.target.value})} required className={inputClass} /></div>
              </div>
            </div>
              
            {/* Panel de Facturación */}
            <div className="border-t border-white/10 pt-10">
              <h2 className="text-2xl font-display font-bold uppercase tracking-tight text-white mb-10 flex items-center gap-4"><MapPin className="text-primary w-5 h-5"/><T>Facturación</T></h2>
              <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
                <div className="sm:col-span-2 group"><label className={labelClass}><T>País / Región</T></label><input required value={billingInfo.pais} onChange={(e)=>setBillingInfo({...billingInfo, pais:e.target.value})} className={inputClass} /></div>
                <div className="sm:col-span-2 group"><label className={labelClass}><T>Dirección Completa</T></label><input required value={billingInfo.direccion} onChange={(e)=>setBillingInfo({...billingInfo, direccion:e.target.value})} className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Ciudad</T></label><input required value={billingInfo.localidad} onChange={(e)=>setBillingInfo({...billingInfo, localidad:e.target.value})} className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Estado</T></label><input required value={billingInfo.estado} onChange={(e)=>setBillingInfo({...billingInfo, estado:e.target.value})} className={inputClass} /></div>
                <div className="group"><label className={labelClass}><T>Código Postal</T></label><input required value={billingInfo.codigo_postal} onChange={(e)=>setBillingInfo({...billingInfo, codigo_postal:e.target.value})} className={inputClass} /></div>
              </div>
              <div className="mt-12">
                <label className="flex items-center gap-4 cursor-pointer text-white/70 text-sm">
                  <input type="checkbox" checked={addNotes} onChange={(e)=>setAddNotes(e.target.checked)} className="w-4 h-4 accent-primary bg-transparent border-white/20" />
                  <T>Añadir indicaciones al concierge (Opcional)</T>
                </label>
                {addNotes && <textarea value={orderNotes} onChange={(e) => setOrderNotes(e.target.value)} className="w-full bg-transparent border-0 border-b border-white/20 mt-6 min-h-[80px] font-sans text-lg text-white focus:outline-none resize-none placeholder:text-white/20" placeholder="Alergias, peticiones..." />}
              </div>
            </div>

            {/* Panel de Pago Etomin Integrado */}
            <div className="bg-white/5 border border-white/10 p-10 md:p-16 relative">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8">
                <h2 className="text-2xl font-display font-bold uppercase tracking-tight text-white flex items-center gap-4">
                  <CreditCard className="text-primary w-5 h-5" />
                  <T>Pago Seguro</T>
                </h2>
                {/* Logo principal de Etomin */}
                <div className="flex items-center gap-4">
                  <span className="text-[9px] font-bold text-white/30 tracking-[0.4em] uppercase">Powered By</span>
                  <img src="/etomin_logo.svg" alt="Etomin" className="h-5 object-contain " />
                </div>
              </div>

              <div className="grid gap-10">
                <div><label className={labelClass}><T>Número de Tarjeta</T></label><input required maxLength={19} value={cardInfo.number} onChange={(e)=>setCardInfo({...cardInfo, number: e.target.value.replace(/\D/g, '')})} className={`${inputClass} font-mono tracking-widest`} /></div>
                <div><label className={labelClass}><T>Titular de la Tarjeta</T></label><input required value={cardInfo.name} onChange={(e)=>setCardInfo({...cardInfo, name: e.target.value.toUpperCase()})} className={inputClass} /></div>
                <div className="grid grid-cols-2 gap-10">
                  <div><label className={labelClass}><T>Vencimiento</T></label><input required maxLength={5} value={cardInfo.expiry} onChange={handleExpiryChange} placeholder="MM/AA" className={`${inputClass} font-mono tracking-widest text-center`} /></div>
                  <div><label className={labelClass}><T>CVV</T></label><input type="password" required maxLength={4} value={cardInfo.cvv} onChange={(e)=>setCardInfo({...cardInfo, cvv: e.target.value.replace(/\D/g, '')})} className={`${inputClass} font-mono tracking-widest text-center`} /></div>
                </div>
              </div>

              {/* Insignia de Seguridad Etomin Inferior */}
              <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-[9px] font-bold text-white/40 tracking-widest uppercase max-w-[250px] leading-relaxed">
                    <T>Tus datos están encriptados de extremo a extremo y protegidos por Etomin.</T>
                  </p>
                </div>
                <img src="/etomin_secbadge.svg" alt="Etomin Secure Payment" className="h-10 object-contain opacity-50 mix-blend-lighten" />
              </div>
            </div>

          </div>
            
          {/* Panel Lateral Sticky: Resumen */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-40">
            <div className="bg-black border border-white/10 p-10 shadow-2xl">
              <h2 className="text-xl font-display font-bold uppercase text-white mb-8 border-b border-white/10 pb-6 tracking-tight"><T>Resumen</T></h2>
              <div className="space-y-6 mb-10 border-b border-white/10 pb-8">
                {cart.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm items-start gap-4">
                    <span className="text-white/60 font-light"><T>{item.experience.title}</T> <span className="font-bold text-white block mt-1">x{item.people} <T>pax</T></span></span>
                    <span className="font-serif font-bold text-white">{formatPrice(item.totalPrice)}</span>
                  </div>
                ))}
              </div>
              <div className="mb-12">
                <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] block mb-4"><T>Inversión Total</T></span>
                <div className="text-5xl font-serif font-black text-white tracking-tight">{formatPrice(finalTotal)}</div>
              </div>
              <button type="submit" disabled={!isFormValid || isProcessing} className="w-full bg-white hover:bg-primary text-black hover:text-white font-bold tracking-[0.3em] uppercase text-[10px] h-16 transition-all flex items-center justify-center gap-4 disabled:opacity-30 disabled:cursor-not-allowed group">
                {isProcessing ? <Loader2 className="animate-spin w-4 h-4" /> : <ShieldCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />}
                {isProcessing ? <T>Procesando Vía Etomin...</T> : <T>Autorizar Pago</T>}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      <Header />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center pt-32"><Loader2 className="animate-spin w-10 h-10 text-primary" /></div>}>
        <CheckoutContent />
      </Suspense>
      <Footer />
    </div>
  );
}