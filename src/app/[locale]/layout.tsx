import "../globals.css";
import { ClientBody } from "@/app/ClientBody";
import { ReactNode } from "react";
import type { Metadata } from "next";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
  title: "Destinos Claros | Rutas Gastronómicas y Cultura en México",
  description: "Descubre y reserva recorridos culinarios auténticos en México, con precios transparentes y anfitriones locales.",
  metadataBase: new URL("https://destinosclaros.com.mx"),
};

export default async function RootLayout({ children, params }: Props) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;

  return (
    <html lang={locale}>
      <ClientBody locale={locale}>
        <div className="bg-background text-foreground min-h-screen selection:bg-primary/15 selection:text-primary">
          {children}
        </div>
      </ClientBody>
    </html>
  );
}
