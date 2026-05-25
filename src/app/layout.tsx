import type { Metadata } from "next";
import { Bebas_Neue, Rajdhani } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const rajdhani = Rajdhani({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GoFit Ecuador | Sport for Life — Latacunga & Machachi",
  description:
    "Entrenamos cuerpo, mente y actitud. El gimnasio GoFit Ecuador en Latacunga y Machachi te ofrece entrenadores certificados, clases grupales dinámicas y planes nutricionales personalizados. ¡Inscríbete ya!",
  keywords: [
    "gimnasio Ecuador",
    "GoFit Ecuador",
    "gym Latacunga",
    "gym Machachi",
    "fitness Ecuador",
    "entrenamiento",
    "clases grupales",
    "Sport for Life",
  ],
  openGraph: {
    title: "GoFit Ecuador | Sport for Life",
    description:
      "Entrenamos cuerpo, mente y actitud. Sedes en Latacunga y Machachi.",
    url: "https://gofit-ecuador.vercel.app",
    siteName: "GoFit Ecuador",
    images: [
      {
        url: "/logo.png",
        width: 400,
        height: 400,
        alt: "GoFit Ecuador Logo",
      },
    ],
    locale: "es_EC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GoFit Ecuador | Sport for Life",
    description: "Entrenamos cuerpo, mente y actitud.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${bebasNeue.variable} ${rajdhani.variable}`}>
      <body className="antialiased min-h-full">{children}</body>
    </html>
  );
}
