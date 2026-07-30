"use client";
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useTransition } from "react";
import Link from "next/link";
import { T } from "@/components/T";

export function Footer() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();

  const handleLang = (lang: string) => {
    startTransition(() => router.replace(pathname.replace(`/${locale}`, `/${lang}`) || `/${lang}`));
  };

  return (
    <footer className="bg-background pt-24 pb-12 overflow-hidden text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-texture opacity-30 mix-blend-overlay pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full max-w-screen-2xl">
        
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 border-b border-white/10 pb-16 mb-8">
          
          {/* Lado Izquierdo: Branding y Sede */}
          <div className="flex flex-col justify-between max-w-sm">
            <Link href={`/${locale}/`} className="mb-10 block">
              <span className="text-4xl md:text-5xl font-serif font-black tracking-widest text-white uppercase">
                RUTAE<span className="text-primary">.</span>
              </span>
            </Link>
            
            <span className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-4 block">
              <T>Concierge Privado</T>
            </span>
            <p className="text-white/60 font-sans text-sm leading-relaxed mb-6">
              Ciudad de México, MX.<br/>
              Redefiniendo la hospitalidad y la alta gastronomía de origen.
            </p>
            <a href="mailto:hola@rutae.com.mx" className="text-white hover:text-primary transition-colors text-sm font-bold tracking-widest uppercase">
              hola@rutae.com.mx
            </a>
          </div>

          {/* Lado Derecho: Navegación e Idioma */}
          <div className="flex flex-col md:flex-row gap-16 md:gap-24">
            
            {/* Menú */}
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-bold text-white/30 tracking-[0.4em] uppercase">
                <T>Navegación</T>
              </span>
              <ul className="flex flex-col gap-4 font-bold text-white/70 uppercase tracking-[0.3em] text-xs">
                <li><Link href={`/${locale}/`} className="hover:text-primary transition-colors"><T>Inicio</T></Link></li>
                <li><Link href={`/${locale}/nosotros`} className="hover:text-primary transition-colors"><T>Nosotros</T></Link></li>
                <li><Link href={`/${locale}/experiencias`} className="hover:text-primary transition-colors"><T>Colección</T></Link></li>
                <li><Link href={`/${locale}/#contacto`} className="hover:text-primary transition-colors"><T>Concierge</T></Link></li>
              </ul>
            </div>

            {/* Nuevo selector de idioma (Interruptor Elegante) */}
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-bold text-white/30 tracking-[0.4em] uppercase">
                <T>Idioma</T>
              </span>
              <div className="inline-flex items-center border border-white/20 p-1 bg-white/5 w-fit">
                <button 
                  onClick={() => handleLang('es')} 
                  className={`px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-300 ${locale === 'es' ? 'bg-primary text-white shadow-md' : 'text-white/40 hover:text-white'}`}
                >
                  ES
                </button>
                <button 
                  onClick={() => handleLang('en')} 
                  className={`px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-300 ${locale === 'en' ? 'bg-primary text-white shadow-md' : 'text-white/40 hover:text-white'}`}
                >
                  EN
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Línea Legal Minimalista */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-bold font-sans text-white/30 uppercase tracking-widest pt-2">
          <p>© {new Date().getFullYear()} RUTAE <T>Todos los derechos reservados.</T></p>
          
          <div className="flex gap-6">
            <Link href={`/${locale}/aviso-de-privacidad`} className="hover:text-white transition-colors"><T>Privacidad</T></Link>
            <Link href={`/${locale}/terminos`} className="hover:text-white transition-colors"><T>Términos</T></Link>
          </div>
        </div>

      </div>
    </footer>
  );
}