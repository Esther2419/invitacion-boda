import type { Metadata, Viewport } from "next";
import { Great_Vibes, Cormorant_Garamond } from "next/font/google";
import { BODA_CONFIG } from "@/config/boda";
import "./globals.css";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: `Invitación de Boda — ${BODA_CONFIG.novios.nombresCompletos}`,
  description: `${BODA_CONFIG.fecha.mostrarFecha} — ${BODA_CONFIG.novios.nombresCompletos}. ${BODA_CONFIG.novios.fraseBienvenida}`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5A0F1B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${greatVibes.variable} ${cormorant.variable} scroll-smooth`}
    >
      <body className="min-h-dvh bg-[#F6EFE6] text-[#3A0810] antialiased selection:bg-[#5A0F1B] selection:text-[#F6EFE6]">
        {children}
      </body>
    </html>
  );
}
