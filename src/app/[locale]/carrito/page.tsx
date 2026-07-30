"use client";
import { T } from "@/components/T";
import { useLocale } from 'next-intl';
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Trash2, Minus, Plus, Compass, ArrowRight, Calendar, MapPin } from "lucide-react";

export default function CarritoPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const locale = useLocale();

  const formatPrice = (price: number) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 }).format(price);
  const formatDate = (dateStr: string) => new Date(dateStr + "T00:00:00").toLocaleDateString("es-MX", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      <Header />
      
      <main className="flex-1 pt-40 pb-32 relative z-10">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 border-b border-white/10 pb-12">
            <div>
              <span className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-6 block border-l-2 border-primary pl-4">
                <T>Dossier de Viaje</T>
              </span>
              <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white mb-4 uppercase leading-[0.85]">
                SELECCIÓN<span className="text-primary">.</span>
              </h1>
              <p className="text-xl font-sans text-white/50 font-light">
                {cart.items.length} {cart.items.length === 1 ? <T>expedición en curso</T> : <T>expediciones en curso</T>}.
              </p>
            </div>
            {cart.items.length > 0 && (
              <button onClick={clearCart} className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-primary transition-colors flex items-center gap-3 border-b border-transparent hover:border-primary pb-1">
                <Trash2 className="w-3 h-3" /> <T>Vaciar Dossier</T>
              </button>
            )}
          </div>

          {cart.items.length === 0 ? (
            <div className="py-32 flex flex-col items-center justify-center border border-white/10 bg-white/5 backdrop-blur-sm">
              <Compass className="w-16 h-16 text-white/20 mb-8" strokeWidth={1} />
              <h2 className="text-4xl font-display font-bold uppercase tracking-tight text-white mb-6"><T>Lienzo en Blanco</T></h2>
              <p className="text-white/50 font-sans mb-12 max-w-md text-center leading-relaxed font-light">
                <T>Aún no has seleccionado ninguna expedición. Explora nuestra colección y diseña tu próxima travesía.</T>
              </p>
              <Link href={`/${locale}/experiencias`} className="h-16 px-12 bg-white hover:bg-primary text-black hover:text-white font-bold tracking-[0.3em] uppercase text-[10px] transition-colors flex items-center gap-4 group">
                <T>Explorar Orígenes</T>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
              
              <div className="lg:col-span-7 xl:col-span-8 space-y-16">
                {cart.items.map((item, i) => {
                  const itemImage = item.experience.images && item.experience.images.length > 0 ? item.experience.images[0] : '/placeholder.jpg';
                  return (
                    <article key={`${item.activityId}-${item.date}`} className="group flex flex-col border-b border-white/10 pb-16 relative">
                      <div className="flex justify-between items-start mb-8">
                        <span className="text-[10px] font-bold text-white/40 tracking-[0.3em] uppercase">
                          {String(i + 1).padStart(2, '0')} — <T>{item.experience.plan_type}</T>
                        </span>
                        <button onClick={() => removeFromCart(item.activityId, item.date)} className="text-white/20 hover:text-primary transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="flex flex-col xl:flex-row gap-10">
                        <div className="w-full xl:w-[45%] aspect-[4/3] relative overflow-hidden bg-black border border-white/5">
                          <img src={itemImage} alt={item.experience.title} className="absolute inset-0 w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105" />
                        </div>
                        <div className="w-full xl:w-[55%] flex flex-col justify-between">
                          <div>
                            <h3 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tight text-white mb-6 leading-[1.1]"><T>{item.experience.title}</T></h3>
                            <div className="flex flex-col gap-4 text-xs font-bold uppercase tracking-[0.2em] text-white/50 mb-8">
                              <span className="flex items-center gap-4"><MapPin className="w-4 h-4 text-primary" /> {item.experience.destination}</span>
                              <span className="flex items-center gap-4"><Calendar className="w-4 h-4 text-primary" /> <T>{formatDate(item.date)}</T></span>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-end justify-between gap-6 pt-6 border-t border-white/10">
                            <div className="flex items-center gap-6 border border-white/20 h-12 bg-transparent px-2">
                              <button className="text-white/40 hover:text-white px-2 disabled:opacity-20" onClick={() => updateQuantity(item.activityId, item.date, item.people - 1)} disabled={item.people <= 1}><Minus className="w-3 h-3" /></button>
                              <span className="font-display font-bold text-lg text-white w-6 text-center">{item.people}</span>
                              <button className="text-white/40 hover:text-white px-2" onClick={() => updateQuantity(item.activityId, item.date, item.people + 1)}><Plus className="w-3 h-3" /></button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-serif font-bold text-white leading-none mb-2">{formatPrice(item.totalPrice)}</p>
                              <p className="text-[8px] font-bold text-primary uppercase tracking-[0.3em]"><T>IVA Incluido</T></p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-40">
                <div className="bg-white/5 border border-white/10 p-10 md:p-12 shadow-2xl backdrop-blur-md">
                  <h2 className="text-xl font-display font-bold uppercase tracking-widest text-white mb-10"><T>Inversión</T></h2>
                  <div className="space-y-6 mb-10 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    <div className="flex justify-between border-b border-white/10 pb-4">
                      <span><T>Subtotal</T></span>
                      <span className="text-white">{formatPrice(cart.total)}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-4">
                      <span><T>Impuestos</T></span>
                      <span className="text-primary"><T>Incluidos</T></span>
                    </div>
                  </div>
                  <div className="flex flex-col mb-12">
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-4"><T>Total a Pagar</T></span>
                    <span className="text-5xl font-serif font-bold text-white tracking-tight leading-none">{formatPrice(cart.total)}</span>
                  </div>
                  <Link href={`/${locale}/checkout`} className="flex items-center justify-center w-full h-16 bg-primary text-white hover:bg-white hover:text-black font-bold tracking-[0.3em] uppercase text-[10px] transition-colors gap-4 group">
                    <T>Procesar Expedición</T>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </aside>

            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}