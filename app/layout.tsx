import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import SiteProviders from "@/components/providers/SiteProviders";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skid Power | Excelência em engenharia industrial",
  description:
    "Site institucional e catálogo técnico da Skid Power: conexões dupla anilha, válvulas, tubings, instrumentação e soluções Inpro/Seal.",
  icons: {
    icon: "/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${archivo.variable}`}>
      <body>
        <SiteProviders>{children}</SiteProviders>
      </body>
    </html>
  );
}
