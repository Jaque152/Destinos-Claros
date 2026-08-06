"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { T } from "@/components/T";
import { useT } from "@/hooks/useT";
import { useCart } from "@/context/CartContext";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function PagoFolioPage() {
  const router = useRouter();
  const locale = useLocale();
  const { addToCart } = useCart();
  
  const [monto, setMonto] = useState("");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [folio, setFolio] = useState("");
  const [fecha, setFecha] = useState("");

  const handleMontoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9.]/g, ''); 
    setMonto(val);
  };

  const isFormValid = parseFloat(monto) > 0 && nombre.trim().length > 0 && email.includes("@") && folio.trim().length > 0 && fecha !== "";

  const handleConfirmarReserva = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const montoNumerico = parseFloat(monto);
    const customExperienceItem = {
      activityId: 0,
      experience: {
        id: 0, title: "Curaduría Privada RUTAE", slug: "curaduria-privada", plan_type: "Acceso Reservado", destination: "Múltiples Destinos",
        price: montoNumerico, currency: "MXN", tax_included: true, description: `Pago asociado al folio confidencial: ${folio}`,
        suggested_route: [], included: ["Itinerario de autor", "Concierge Privado 24/7", "Accesos Exclusivos"], logistics: {}, category_id: 0,
        images: ["https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074&auto=format&fit=crop"]
      },
      date: fecha, people: 1, pricePerPerson: montoNumerico, totalPrice: montoNumerico
    };

    addToCart(customExperienceItem);
    sessionStorage.setItem("rutae_temp_contact", JSON.stringify({ nombre, email, folio })); 
    router.push(`/${locale}/carrito`);
  };

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split("T")[0];

  // CLASES CORREGIDAS
  const inputClass = "w-full bg-transparent border-b border-white/20 px-4 pt-4 pb-5 text-base md:text-lg font-sans font-light text-white placeholder:text-white/20 focus:border-primary outline-none rounded-none transition-colors leading-relaxed";
  const labelClass = "block text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mb-2 pl-4";

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      <Header />
      
      <main className="flex-1 pt-40 pb-32 relative z-10 flex items-center justify-center">
        <div className="container mx-auto px-6 lg:px-12 max-w-screen-lg w-full">
          
          <div className="mb-20 text-center">
            <span className="inline-flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-8 border border-primary/30 px-6 py-2">
              <ShieldCheck className="w-4 h-4" /> <T>Terminal Segura</T>
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-serif font-black tracking-tighter text-white uppercase leading-[0.85] mb-6">
              ACCESO<br/>RESERVADO<span className="text-primary">.</span>
            </h1>
            <p className="text-lg text-white/50 font-sans max-w-xl mx-auto leading-relaxed font-light">
              <T>Liquidación de itinerarios a la medida. Ingresa los datos de tu folio para asegurar tu expedición.</T>
            </p>
          </div>

          <div className="bg-black border border-white/10 p-10 md:p-20 shadow-2xl">
            <form onSubmit={handleConfirmarReserva} className="flex flex-col gap-20">
              
              <div>
                <label className="block text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-4 pl-4"><T>Valor de Inversión (MXN)</T></label>
                <div className="flex items-end gap-6 border-b border-white pb-6 focus-within:border-primary transition-colors">
                  <span className="text-4xl md:text-6xl font-serif italic text-white/30 leading-none pl-2 pb-2">$</span>
                  {/* Monto corregido con padding para que los números grandes no choquen */}
                  <input 
                    type="text" value={monto} onChange={handleMontoChange} placeholder="0.00" required
                    className="border-none bg-transparent px-4 pb-2 pt-2 text-5xl md:text-7xl font-sans font-black text-white focus:outline-none focus-visible:ring-0 shadow-none h-auto placeholder:text-white/10 tracking-tighter w-full leading-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-16 md:gap-24">
                <div className="group">
                  <label className={labelClass}><T>Titular de la Reserva</T></label>
                  <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required placeholder="JOHN DOE" className={inputClass} />
                </div>
                <div className="group">
                  <label className={labelClass}><T>Correo Confidencial</T></label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="HELLO@MAIL.COM" className={inputClass} />
                </div>
                <div className="group">
                  <label className={labelClass}><T>Folio Asignado</T></label>
                  <input type="text" value={folio} onChange={(e) => setFolio(e.target.value.toUpperCase())} required placeholder="RT-001" className={`${inputClass} uppercase tracking-widest`} />
                </div>
                <div className="group">
                  <label className={labelClass}><T>Fecha de Inicio</T></label>
                  <input type="date" value={fecha} min={minDateStr} onChange={(e) => setFecha(e.target.value)} required style={{ colorScheme: 'dark' }} className={`${inputClass} [&::-webkit-calendar-picker-indicator]:invert opacity-50 focus:opacity-100 cursor-pointer`} />
                </div>
              </div>

              <div className="pt-8 border-t border-white/10 flex justify-end">
                <button type="submit" disabled={!isFormValid} className="w-full md:w-auto h-16 px-16 bg-white hover:bg-primary text-black hover:text-white font-bold tracking-[0.4em] uppercase text-[10px] transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-4 group">
                  <T>Añadir al Dossier</T>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>

            </form>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}