"use client";

import { T } from "@/components/T";
import { useLocale } from 'next-intl';
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Compass } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: <T>Inicio</T> },
  { href: "/nosotros", label: <T>Nosotros</T> },
  { href: "/experiencias", label: <T>Rutas</T> },
  { href: "/#contacto", label: <T>Contacto</T> },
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
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency", currency: "MXN", minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "py-3 px-4 md:px-8" : "py-5 px-4 md:px-10"
      }`}
    >
      <div
        className={`max-w-screen-xl mx-auto px-5 md:px-8 py-3.5 flex items-center justify-between transition-all duration-300 rounded-full ${
          isScrolled || !isHome
            ? "bg-card/90 backdrop-blur-xl border border-border shadow-md"
            : "bg-card/70 backdrop-blur-md border border-border/60 shadow-sm"
        }`}
      >
        {/* LOGO DESTINOS CLAROS */}
        <Link href={`/${locale}/`} className="relative z-50 flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Compass className="w-4 h-4" strokeWidth={2} />
          </span>
          <span className="text-lg md:text-xl font-serif font-bold tracking-tight text-foreground whitespace-nowrap">
            Destinos <span className="text-primary">Claros</span>
          </span>
        </Link>

        {/* Navegación Desktop */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, index) => {
            const fullHref = `/${locale}${link.href}`;
            const isActive = pathname === fullHref || (link.href === "/" && isHome);
            return (
              <Link
                key={index}
                href={fullHref}
                className={`text-sm font-medium transition-colors duration-200 relative py-1 ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-foreground/75 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Acciones Derecha */}
        <div className="flex items-center gap-3 md:gap-4 relative z-50">
          <Link
            href={`/${locale}/cotizar`}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground text-xs font-semibold transition-colors"
          >
            <T>Cotizar viaje</T>
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setShowMiniCart(true)}
            onMouseLeave={() => setShowMiniCart(false)}
          >
            <Link
              href={`/${locale}/carrito`}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-border bg-background hover:border-primary/50 text-foreground transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-primary" strokeWidth={1.8} />
              <span className="text-xs font-semibold tabular-nums">
                {itemCount}
              </span>
            </Link>

            {/* Mini Cart */}
            {showMiniCart && (
              <div className="absolute right-0 top-full mt-3 w-80 bg-card/95 backdrop-blur-xl rounded-2xl overflow-hidden z-50 border border-border shadow-xl">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <h3 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                    <T>Tu Itinerario</T>
                  </h3>
                  <span className="text-xs font-medium text-primary">{itemCount} <T>rutas</T></span>
                </div>
                {cart.items.length === 0 ? (
                  <div className="p-8 text-center flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      <T>Aún no has agregado experiencias</T>
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="max-h-64 overflow-y-auto p-4 flex flex-col gap-3">
                      {cart.items.slice(0, 3).map((item) => {
                        const miniImage = item.experience.images && item.experience.images.length > 0
                          ? item.experience.images[0]
                          : '/placeholder.jpg';
                        return (
                          <div key={`${item.activityId}-${item.date}`} className="flex gap-3 items-center p-2 rounded-xl hover:bg-muted/50 transition-colors">
                            <img src={miniImage} className="w-14 h-14 rounded-xl object-cover border border-border" alt={item.experience.title} />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold text-foreground truncate"><T>{item.experience.title}</T></h4>
                              <p className="text-xs text-muted-foreground mt-0.5">{item.people} <T>personas</T></p>
                              <p className="text-sm font-semibold text-primary mt-0.5">{formatPrice(item.totalPrice)}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="p-4 border-t border-border bg-muted/30">
                      <Link
                        href={`/${locale}/carrito`}
                        className="block w-full py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center text-xs font-semibold"
                      >
                        <T>Ver carrito y reservar</T>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            className="lg:hidden p-2 rounded-full border border-border bg-background text-foreground hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center p-6">
          <nav className="flex flex-col items-center gap-6 w-full max-w-xs">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={`/${locale}${link.href}`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 text-2xl font-serif font-semibold text-foreground hover:text-primary transition-colors border-b border-border/50"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/cotizar`}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 w-full py-3.5 rounded-full bg-primary text-primary-foreground text-center font-semibold text-sm shadow-md"
            >
              <T>Cotizar viaje</T>
            </Link>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full border border-border bg-card text-foreground"
            aria-label="Cerrar menú"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      )}
    </header>
  );
}
