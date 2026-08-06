"use client";
import { useLocale } from 'next-intl';
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image"; 
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { supabase } from '@/lib/supabase';
import { Search, ArrowRight, Loader2, Compass } from "lucide-react";
import { Experience, SupabaseExperienceResponse } from "@/lib/types";
import { T } from "@/components/T";
import { useT } from "@/hooks/useT";

function ExperienciasContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("categoria");
  const locale = useLocale();
  
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [categories, setCategories] = useState<{ id: number; name: string; slug: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [searchTerm, setSearchTerm] = useState("");
  
  const phSearch = useT("Buscar ingrediente o ruta...");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const { data: catData } = await supabase.from('categories_rutae').select('*');
        if (catData) setCategories(catData);

        const { data: actData } = await supabase
          .from('activities_rutae')
          .select(`
            id, title, slug, plan_type, destination, price, description, images, category_id,
            categories:categories_rutae (id, name, slug)
          `);

        if (actData) {
          const mappedData: Experience[] = (actData as unknown as SupabaseExperienceResponse[]).map((item) => ({
            id: item.id, title: item.title, slug: item.slug, plan_type: item.plan_type, 
            destination: item.destination, price: item.price, currency: item.currency || 'MXN',
            tax_included: item.tax_included !== false, description: item.description || "",
            images: item.images || [], category_id: item.category_id,
            categories: item.categories || undefined, suggested_route: [], included: [], logistics: {}
          }));
          setExperiences(mappedData);
        }
      } catch (error) {
        console.error("Error fetchData:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredExperiences = experiences.filter((exp) => {
    const matchesCategory = !selectedCategory || exp.categories?.slug === selectedCategory;
    const matchesSearch = !searchTerm ||
      exp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.destination.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatPrice = (price: number) => {
    const formatter = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 });
    return `${formatter.format(price)} MXN`;
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="w-12 h-12 animate-spin text-primary" />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      <Header />
      
      <main className="flex-1 w-full relative z-10 pt-32 pb-0">
        
        {/* =========================================================
            CABECERA & ÍNDICE HORIZONTAL
            ========================================================= */}
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 mb-20">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 pt-10 md:pt-20 mb-12">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-6 block border-l-2 border-primary pl-4">
                <T>Colección de Experiencias</T>
              </span>
              <h1 className="text-6xl md:text-8xl lg:text-[11rem] font-serif font-black tracking-tighter text-white uppercase leading-[0.8]">
                ORIGEN<span className="text-primary">.</span>
              </h1>
            </div>

            <div className="w-full lg:w-80">
              <div className="relative group border-b border-white/20 pb-3">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-primary transition-colors" />
                <input
                  placeholder={phSearch}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-8 h-8 border-0 focus-visible:ring-0 focus-visible:border-primary focus:outline-none rounded-none bg-transparent font-sans text-white placeholder:text-white/20 text-xs tracking-widest uppercase transition-colors"
                />
              </div>
            </div>
          </div>

          <div 
            className="w-full border-y border-white/10 overflow-x-auto [&::-webkit-scrollbar]:hidden" 
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <nav className="flex items-center gap-12 min-w-max">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`relative py-6 text-[10px] font-bold uppercase tracking-[0.3em] transition-colors ${!selectedCategory ? 'text-white' : 'text-white/40 hover:text-white'}`}
              >
                <T>Carta Completa</T>
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-primary transition-transform origin-left duration-300 ${!selectedCategory ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
              
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`relative py-6 text-[10px] font-bold uppercase tracking-[0.3em] transition-colors ${selectedCategory === cat.slug ? 'text-white' : 'text-white/40 hover:text-white'}`}
                >
                  <T>{cat.name}</T>
                  <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-primary transition-transform origin-left duration-300 ${selectedCategory === cat.slug ? 'scale-x-100' : 'scale-x-0'}`} />
                </button>
              ))}
            </nav>
          </div>

        </div>

        {/* =========================================================
            LISTA DE RUTAS (Imágenes a Sangre ajustadas)
            ========================================================= */}
        <section className="w-full border-t border-white/10">
          
          {filteredExperiences.length === 0 ? (
            <div className="text-center py-40 flex flex-col items-center justify-center max-w-screen-2xl mx-auto">
              <Compass className="w-16 h-16 text-white/10 mb-6" strokeWidth={1} />
              <h3 className="text-3xl font-display font-bold text-white mb-4 uppercase tracking-tight"><T>Mesa no disponible</T></h3>
              <p className="text-white/50 font-sans"><T>Intenta ajustando los filtros de tu búsqueda.</T></p>
            </div>
          ) : (
            <div className="flex flex-col">
              {filteredExperiences.map((exp, index) => {
                const thumbImage = exp.images?.length > 0 ? exp.images[0] : '/placeholder.jpg';
                const isEven = index % 2 === 0;

                return (
                  // Usamos items-stretch para que ambos lados midan lo mismo siempre
                  <article key={exp.id} className="w-full border-b border-white/10 flex flex-col lg:flex-row items-stretch group overflow-hidden bg-background">
                    
                    {/* BLOQUE DE IMAGEN (Corregido para evitar huecos negros) */}
                    {/* h-[50vh] en móvil, pero h-auto en desktop para igualar al texto */}
                    <div className={`w-full lg:w-[55%] h-[50vh] lg:h-auto relative overflow-hidden bg-black shrink-0 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="absolute inset-0 bg-background/20 mix-blend-overlay z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                      
                      {/* El Link ahora abarca el 100% absoluto de la caja */}
                      <Link href={`/${locale}/experiencias/${exp.id}`} className="block absolute inset-0 w-full h-full z-10">
                        <Image 
                          src={thumbImage} alt={exp.title} fill sizes="(max-width: 1200px) 100vw, 55vw"
                          className="object-cover scale-100 group-hover:scale-105 grayscale-[30%] group-hover:grayscale-0 transition-all duration-[1.5s]" 
                        />
                      </Link>
                    </div>

                    {/* BLOQUE DE TEXTO */}
                    <div className={`w-full lg:w-[45%] relative flex flex-col justify-center p-8 md:p-14 xl:p-20 min-w-0 ${isEven ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'} border-white/10`}>
                      
                      {/* Marca de Agua Gigante */}
                      <span className="absolute top-8 left-8 text-[8rem] xl:text-[14rem] font-serif italic text-white/5 leading-none select-none pointer-events-none z-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <div className="relative z-10 h-full flex flex-col justify-center w-full">
                        
                        <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
                          <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] break-words">
                            <T>{exp.destination}</T>
                          </span>
                          <span className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em] border border-white/10 px-3 py-1 whitespace-nowrap">
                            <T>{exp.plan_type}</T>
                          </span>
                        </div>
                        
                        <h3 className="text-3xl md:text-4xl xl:text-5xl font-display font-bold uppercase tracking-tight text-white mb-8 leading-[1.1] break-words">
                          <Link href={`/${locale}/experiencias/${exp.id}`} className="hover:text-white/60 transition-colors">
                            <T>{exp.title}</T>
                          </Link>
                        </h3>
                        
                        <p className="text-white/60 font-sans text-sm md:text-base leading-relaxed line-clamp-4 mb-12 font-light">
                          <T>{exp.description}</T>
                        </p>

                        <div className="mt-auto border-t border-white/10 pt-8 flex items-end justify-between gap-4 flex-wrap">
                          <div>
                            <span className="block text-[9px] font-bold text-white/30 uppercase tracking-[0.3em] mb-2"><T>Inversión</T></span>
                            <span className="text-2xl font-serif font-bold text-white whitespace-nowrap">{formatPrice(exp.price)}</span>
                          </div>
                          
                          <Link href={`/${locale}/experiencias/${exp.id}`} className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:border-primary shrink-0 transition-all relative z-20">
                            <ArrowRight className="w-5 h-5 text-white group-hover:text-background transition-colors" />
                          </Link>
                        </div>
                      </div>

                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

      </main>
      <Footer />
    </div>
  );
}

export default function ExperienciasPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    }>
      <ExperienciasContent />
    </Suspense>
  );
}