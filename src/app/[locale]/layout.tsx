import "../globals.css";
import { ClientBody } from "@/app/ClientBody";
import { ReactNode } from "react";
import type { Metadata } from "next";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

// Metadata actualizada a la nueva marca RUTAE
export const metadata: Metadata = {
  title: "RUTAE | Alta Gastronomía de Origen",
  description: "Diseño de rutas culinarias exclusivas. El origen del sabor trazado en expediciones auténticas por México.",
};

export default async function RootLayout({ children, params }: Props) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;

  return (
    <html lang={locale}>
      <ClientBody locale={locale}>
        {/* El fondo de Piedra Volcánica y texto Blanco Sal dominan toda la app */}
        <div className="bg-background text-foreground min-h-screen">
          {children}
        </div>
      </ClientBody>
    </html>
  );
}