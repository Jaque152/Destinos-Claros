"use client";

import { T } from "@/components/T";
import { useLocale } from 'next-intl';
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react"; 
import { useCart } from "@/context/CartContext";

// Renombramos las secciones a un lenguaje editorial y de lujo
const navLinks = [
  { href: "/", label: <T>Portada</T> },
  { href: "/nosotros", label: <T>Manifiesto</T> },
  { href: "/experiencias", label: <T>Colección</T> }, 
  { href: "/#contacto", label: <T>Concierge</T> },
];

export function Header() {
  const locale = useLocale();
  const pathname = usePathname();
  const [showMiniCart, setShowMiniCart] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cart, getItemCount } = useCart();
  const itemCount = getItemCount();

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !isScrolled;

  // Fondo siempre oscuro/transparente para modo "Noche de Autor"
  const headerBg = isTransparent 
    ? "bg-transparent border-b border-white/5" 
    : "bg-background/95 backdrop-blur-md border-b border-white/10 shadow-2xl";
    
  const paddingClass = isTransparent ? "py-8" : "py-5";
  
  const logoTextColor = "text-white";
  const linkTextColor = "text-white/70 hover:text-white";
  const underlineColor = "bg-primary";
  const iconColor = "text-white/80 hover:text-white";

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency", currency: "MXN", minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-700 ease-in-out ${headerBg} ${paddingClass}`}>
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* LOGO RUTAE. */}
        <Link href={`/${locale}/`} className="relative z-50 flex items-center gap-2">
          <span className={`text-2xl md:text-3xl font-serif font-black tracking-widest transition-colors duration-300 ${logoTextColor} uppercase`}>
            RUTAE<span className="text-primary">.</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-12">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={`/${locale}${link.href}`}
              className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-colors duration-300 relative group ${linkTextColor}`}
            >
              {link.label}
              <span className={`absolute -bottom-3 left-0 w-full h-[1px] transition-transform origin-left duration-300 ${underlineColor} scale-x-0 group-hover:scale-x-100`} />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-8 relative z-50">
          <div
            className="relative"
            onMouseEnter={() => setShowMiniCart(true)}
            onMouseLeave={() => setShowMiniCart(false)}
          >
            <Link href={`/${locale}/carrito`} className={`flex items-center gap-2 transition-colors duration-300 ${iconColor}`}>
              <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                ({itemCount})
              </span>
            </Link>

            {/* Mini Cart Editorial */}
            {showMiniCart && (
              <div className="absolute right-0 top-full mt-8 w-80 bg-background/95 backdrop-blur-xl rounded-none overflow-hidden z-50 border border-white/10 shadow-2xl animate-reveal">
                <div className="p-5 border-b border-white/10">
                  <h3 className="font-bold text-[10px] tracking-[0.3em] uppercase text-white/50">
                    <T>Dossier de Viaje</T>
                  </h3>
                </div>
                {cart.items.length === 0 ? (
                  <div className="p-10 text-center flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border border-white/10 flex items-center justify-center rotate-45">
                      <ShoppingBag className="w-5 h-5 opacity-30 -rotate-45 text-white" strokeWidth={1} />
                    </div>
                    <span className="text-xs font-sans text-white/40"><T>Ninguna ruta seleccionada</T></span>
                  </div>
                ) : (
                  <>
                    <div className="max-h-64 overflow-y-auto p-5 flex flex-col gap-6">
                      {cart.items.slice(0, 3).map((item) => {
                        const miniImage = item.experience.images && item.experience.images.length > 0 
                                            ? item.experience.images[0] : '/placeholder.jpg';
                        return (
                          <div key={`${item.activityId}-${item.date}`} className="flex gap-4 items-start group cursor-default">
                            <img src={miniImage} className="w-16 h-16 object-cover grayscale-[30%] border border-white/10" alt={item.experience.title} />
                            <div className="flex-1 min-w-0 pt-1">
                              <h4 className="text-sm font-display font-bold text-white truncate uppercase tracking-tight"><T>{item.experience.title}</T></h4>
                              <p className="text-[10px] uppercase tracking-widest text-primary mb-2 mt-1">{item.people} pax</p>
                              <p className="text-sm font-sans text-white/80">{formatPrice(item.totalPrice)}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="p-0 border-t border-white/10">
                      <Link href={`/${locale}/carrito`} className="block w-full py-5 bg-primary text-white hover:bg-white hover:text-black transition-colors text-center text-[10px] uppercase tracking-[0.3em] font-bold">
                        <T>Procesar Reserva</T>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <button 
            className={`lg:hidden transition-colors duration-300 ${iconColor}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" strokeWidth={1} /> : <Menu className="w-6 h-6" strokeWidth={1} />}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background z-40 flex flex-col justify-center items-center p-6 animate-fade-in">
          <div className="absolute inset-0 bg-texture opacity-30 mix-blend-multiply pointer-events-none" />
          <nav className="flex flex-col items-center gap-10 relative z-10">
            {navLinks.map((link, index) => (
              <Link 
                key={index} 
                href={`/${locale}${link.href}`} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-display font-bold text-white hover:text-primary transition-colors uppercase tracking-widest"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-8 right-6 text-white"
          >
            <X className="w-8 h-8" strokeWidth={1} />
          </button>
        </div>
      )}
    </header>
  );
}