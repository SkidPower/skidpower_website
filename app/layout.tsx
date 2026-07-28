import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Archivo, Inter } from "next/font/google";
import SiteProviders from "@/components/providers/SiteProviders";
import { localeForRequest, localeToHtmlLang } from "@/lib/domain-locale";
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

async function getRequestLocale() {
  const requestHeaders = await headers();
  return localeForRequest(
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host"),
    requestHeaders.get("accept-language"),
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const description =
    locale === "en"
      ? "Skid Power institutional website and technical catalog for double ferrule fittings, valves, tubing, instrumentation and Inpro/Seal solutions."
      : "Site institucional e catálogo técnico da Skid Power: conexões dupla anilha, válvulas, tubings, instrumentação e soluções Inpro/Seal.";

  return {
    title: "Skid Power | Instrumentation, Fittings & Valves",
    description,
    icons: {
      icon: "/favicon.png",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070708",
};

const themeBootScript = `
  (() => {
    try {
      const saved = localStorage.getItem("skidpower-theme");
      const theme = saved === "light" || saved === "dark" ? saved : "dark";
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch {
      document.documentElement.dataset.theme = "dark";
    }
  })();
`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialLocale = await getRequestLocale();

  return (
    <html
      lang={localeToHtmlLang(initialLocale)}
      className={`${inter.variable} ${archivo.variable}`}
      data-theme="dark"
      data-locale={initialLocale}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <SiteProviders initialLocale={initialLocale}>{children}</SiteProviders>
      </body>
    </html>
  );
}
