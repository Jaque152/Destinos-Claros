"use client";
import { useLocale } from 'next-intl';
import { ArrowRight, Compass, CalendarCheck, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { T } from "@/components/T";

const categoryCards = [
  {
    id: 1,
    number: "01",
    title: "Mercados y Fogones",
    description: "Recorre pasillos llenos de aroma, elige ingredientes frescos de temporada y cocina paso a paso junto a cocineras locales.",
    image: "https://images.unsplash.com/photo-1635363983223-fcf3a1663afc?q=80&w=2000&auto=format&fit=crop",
    tag: "Talleres",
    slug: "talleres-mercados"
  },
  {
    id: 2,
    number: "02",
    title: "Rutas de Herencia",
    description: "Viajes de varios días para descubrir un destino desde su cocina: desde los moles de Oaxaca hasta la tradición maya.",
    image: "https://images.unsplash.com/photo-1700625914525-54dba25d2125?q=80&w=2000&auto=format&fit=crop",
    tag: "Regionales",
    slug: "rutas-regionales"
  },
  {
    id: 3,
    number: "03",
    title: "Vino, Queso y Café",
    description: "Visita fincas cafetaleras entre neblina o brinda en bodegas independientes del Valle de Guadalupe con catas guiadas.",
    image: "https://images.unsplash.com/photo-1770453572726-f51592710ca6?q=80&w=2000&auto=format&fit=crop",
    tag: "Catas",
    slug: "rutas-vino-queso"
  }
];

const steps = [
  {
    step: "01",
    icon: Compass,
    title: "Elige tu experiencia",
    description: "Explora rutas de medio día o circuitos completos según tus gustos, fechas y ritmo de viaje."
  },
  {
    step: "02",
    icon: CalendarCheck,
    title: "Ajustamos cada detalle",
    description: "Adaptamos horarios, alergias o preferencias alimentarias directamente con nuestros anfitriones."
  },
  {
    step: "03",
    icon: UtensilsCrossed,
    title: "Disfruta sin sorpresas",
    description: "Llega y vive la experiencia con traslados, degustaciones y acompañamiento local incluidos."
  }
];

export function Experiences() {
  const locale = useLocale();

  return (
    <section id="experiencias" className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 relative z-10">

        {/* ==========================================
            BLOQUE 1: CÓMO FUNCIONA (Grid Horizontal)
            ========================================== */}
        <div className="mb-24 md:mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                <T>Cómo funciona</T>
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-semibold text-foreground leading-tight">
                <T>Viajar claro, paso a paso</T>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm md:text-base leading-relaxed">
              <T>Sin complicaciones ni intermediarios opacos: sabes exactamente qué incluye tu recorrido desde el primer clic.</T>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-card border border-border rounded-2xl p-7 shadow-sm hover:shadow-md hover:border-primary/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="w-11 h-11 rounded-xl bg-secondary text-secondary-foreground flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </span>
                      <span className="text-xs font-bold text-muted-foreground/60 tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-2.5">
                      <T>{item.title}</T>
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <T>{item.description}</T>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==========================================
            BLOQUE 2: CATÁLOGO DE CATEGORÍAS (Grid 3 Columnas)
            ========================================== */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-border">
            <div>
              <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                <T>Nuestras colecciones</T>
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-semibold text-foreground">
                <T>Explora por tipo de ruta</T>
              </h2>
            </div>
            <Link
              href={`/${locale}/experiencias`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group"
            >
              <T>Ver catálogo completo</T>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categoryCards.map((cat) => (
              <Link
                key={cat.id}
                href={`/${locale}/experiencias?categoria=${cat.slug}`}
                className="group bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-card/90 backdrop-blur-md text-xs font-semibold text-foreground border border-border/50">
                    <T>{cat.tag}</T>
                  </span>
                </div>

                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-serif font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      <T>{cat.title}</T>
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      <T>{cat.description}</T>
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    <T>Descubrir rutas</T>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
