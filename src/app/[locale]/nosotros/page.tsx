"use client";

import { useLocale } from 'next-intl';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { T } from "@/components/T";

export default function SobreNosotrosPage() {
  const locale = useLocale();

  const faqs = [
    {
      q: "¿Cuál es la dinámica para apartar mi lugar?",
      a: "Escoge la vivencia que más resuene contigo y contáctanos. En menos de 24 horas te entregaremos un itinerario a la medida y el acceso seguro para procesar tu reserva de forma inmediata."
    },
    {
      q: "¿Qué contempla exactamente mi inversión?",
      a: "Garantizamos una experiencia sin fricciones: anfitriones expertos, degustaciones acordadas, accesos a recintos, movilidad interna y contribuciones fiscales. Las tarifas están expresadas en pesos mexicanos (IVA incluido). El alojamiento y vuelos se cotizan aparte, salvo en expediciones extendidas."
    },
    {
      q: "¿Orquestan recorridos para círculos íntimos o corporativos?",
      a: "Totalmente. Diseñamos itinerarios confidenciales para parejas, familias o equipos de trabajo. Comparte tu visión y estructuraremos una jornada exclusiva, respetando tus fechas y nivel de privacidad."
    },
    {
      q: "¿Qué métodos de pago manejan y cuál es su política de cancelación?",
      a: "Procesamos pagos vía transferencia, Visa y Mastercard. Podrás recuperar el 100% de tu inversión si cancelas con un mes de anticipación, o el 50% entre 14 y 30 días previos. Por logística de ingredientes y reservas, no hay reembolsos con menos de dos semanas de aviso, salvo emergencias médicas comprobables."
    },
    {
      q: "¿Las travesías están disponibles en idiomas extranjeros?",
      a: "La esencia de nuestros recorridos se narra en español. No obstante, disponemos de intérpretes y guías bilingües (inglés/español) para invitados internacionales; solo te pedimos indicarlo al solicitar tu expedición."
    },
    {
      q: "¿Cómo abordan las alergias o regímenes alimenticios particulares?",
      a: "Con absoluta seriedad. Adaptamos nuestras degustaciones para comensales veganos, celíacos o con cualquier requerimiento específico. Avísanos con antelación para que nuestras cocineras tradicionales preparen los insumos adecuados."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 relative">
      <div className="absolute inset-0 bg-texture mix-blend-overlay opacity-30 pointer-events-none" />
      <Header />

      <main className="flex-1 w-full relative z-10 pt-32 pb-0">

        {/* ==========================================
            SECCIÓN 1: INTRODUCCIÓN TIPOGRÁFICA (TAMAÑO AJUSTADO)
            ========================================== */}
        <section className="pt-24 md:pt-32 pb-16 max-w-screen-2xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
          <span className="text-[20px] font-bold text-primary tracking-[0.4em] uppercase mb-6 block border border-primary/30 px-6 py-2">
            <T>Nuestra Esencia</T>
          </span>
          {/* Tamaño reducido de text-[12rem] a text-7xl/9xl */}
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif font-black tracking-tighter text-white uppercase leading-[0.9] mb-8">
            MANIFIESTO
          </h1>
          <p className="text-lg md:text-2xl font-display uppercase tracking-tight text-white/70 max-w-3xl leading-tight">
            <T>La cocina que respira.</T>
          </p>
        </section>

        {/* ==========================================
            SECCIÓN 2: FOTOGRAFÍA PANORÁMICA A SANGRE (NUEVA IMAGEN)
            ========================================== */}
        <figure className="w-full h-[50vh] md:h-[75vh] relative overflow-hidden bg-black mb-24 md:mb-40">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074&auto=format&fit=crop"
            alt="Alta Gastronomía de Origen"
            className="absolute inset-0 w-full h-full object-cover grayscale-[30%] opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </figure>

        {/* ==========================================
            SECCIÓN 3: CUERPO EDITORIAL (Asimétrico)
            ========================================== */}
        <section className="max-w-screen-xl mx-auto px-6 lg:px-12 mb-32 md:mb-48">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-4 lg:text-right lg:pr-10 border-b lg:border-b-0 lg:border-r border-white/10 pb-10 lg:pb-0">
              <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] block mt-2">
                <T>El Proyecto</T>
              </span>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-10">
              <p className="text-white/90 font-sans text-xl md:text-3xl leading-[1.6] font-light">
                <T>Lejos de los reflectores, el verdadero lujo es probar el fruto de una tierra que ha sido trabajada con respeto.</T>
              </p>
              <div className="w-16 h-[1px] bg-primary my-2" />
              <p className="text-white/60 font-sans text-base md:text-lg leading-[1.8] font-light">
                <T>Fundamos este proyecto con una convicción inquebrantable: la identidad gastronómica de México no reside en los menús prefabricados, sino en las manos de quienes muelen el maíz, cultivan el agave y avivan la leña.</T>
              </p>
              <p className="text-white/60 font-sans text-base md:text-lg leading-[1.8] font-light">
                <T>Tejemos redes directas con familias, agricultores y maestros artesanos. Cada expedición está diseñada para inyectar valor directo a sus comunidades, convirtiendo tu viaje en una forma honesta y profunda de honrar nuestras raíces.</T>
              </p>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECCIÓN 4: FAQ (Guía del Viajero Asimétrica)
            ========================================== */}
        <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 mb-40">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* Título Sticky */}
            <div className="lg:col-span-4 lg:sticky lg:top-40 h-fit">
              <span className="block text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-6 border-l-2 border-primary pl-4">
                <T>Guía del Viajero</T>
              </span>
              <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight text-white leading-[0.9] mb-8">
                <T>Claridad</T><br/>
                <span className="text-white/30"><T>Absoluta.</T></span>
              </h2>
              <p className="font-serif italic text-white/50 text-lg leading-relaxed max-w-xs">
                <T>Respuestas precisas para que inicies tu travesía con total certeza.</T>
              </p>
            </div>

            {/* Lista de Preguntas */}
            <div className="lg:col-span-8 flex flex-col border-t border-white/10">
              {faqs.map((faq, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-8 md:gap-12 py-12 border-b border-white/10 group hover:border-primary transition-colors">
                  
                  {/* Número de Pregunta */}
                  <div className="shrink-0">
                    <span className="text-3xl md:text-4xl font-serif italic text-white/20 group-hover:text-primary transition-colors leading-none block pt-1">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="flex flex-col gap-6">
                    <h3 className="text-xl md:text-2xl font-display font-bold uppercase text-white tracking-tight leading-[1.2]">
                      <T>{faq.q}</T>
                    </h3>
                    <p className="text-white/60 font-sans text-base leading-relaxed font-light">
                      <T>{faq.a}</T>
                    </p>
                  </div>
                  
                </div>
              ))}
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}