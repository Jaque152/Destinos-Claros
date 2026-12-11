"use client";
import { T } from "@/components/T";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FileText } from "lucide-react";

interface LegalPageProps {
  title: string;
  sections: {
    heading: string;
    content: string;
  }[];
}

export function LegalPage({ title, sections }: LegalPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative z-10">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

          {/* Cabecera limpia */}
          <header className="mb-12 md:mb-16 pb-10 border-b border-border">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-5">
              <FileText className="w-3.5 h-3.5 text-primary" />
              <T>Información Legal · Destinos Claros</T>
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-foreground leading-tight">
              <T>{title}</T>
            </h1>
          </header>

          {/* Índice + Contenido */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4 pb-3 border-b border-border">
                  <T>Contenido</T>
                </p>
                <ul className="space-y-2.5">
                  {sections.map((section, idx) => (
                    <li key={idx}>
                      <a
                        href={`#section-${idx}`}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                      >
                        <span className="text-xs font-semibold text-primary/70 mt-0.5 tabular-nums">
                          {(idx + 1).toString().padStart(2, '0')}
                        </span>
                        <span><T>{section.heading}</T></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="lg:col-span-8 flex flex-col gap-8">
              {sections.map((section, index) => (
                <section
                  key={index}
                  id={`section-${index}`}
                  className="scroll-mt-28 bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm"
                >
                  <h2 className="text-xl md:text-2xl font-serif font-semibold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-secondary text-primary text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <T>{section.heading}</T>
                  </h2>

                  <div className="text-muted-foreground text-base leading-relaxed whitespace-pre-wrap">
                    <T>{section.content}</T>
                  </div>
                </section>
              ))}
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
