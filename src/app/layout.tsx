import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = localFont({
  src: "../../public/fonts/Inter-Variable.ttf",
  variable: "--font-inter",
  display: "swap",
});

const sora = localFont({
  src: "../../public/fonts/Sora-Variable.ttf",
  variable: "--font-sora",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAFAFA",
};

export const metadata: Metadata = {
  title: "¿Tu negocio está listo para el Mundial? | Quiz Gratis",
  description:
    "Descubre qué tan preparado está tu negocio para aprovechar la oportunidad económica más grande de la década. Quiz gratis de 3 minutos.",
  openGraph: {
    title: "¿Tu negocio está listo para el Mundial 2026?",
    description:
      "Responde unas cuantas preguntas y recibe tu Carta de Jugador con el diagnóstico de tu negocio.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${sora.variable} ${jakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
