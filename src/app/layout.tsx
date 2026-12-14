import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { BotonWhatsapp } from "@/components/boton-whatsapp";
import { Cabecera, Pie } from "@/components/cabecera";
import { fotos, sitio } from "@/lib/sitio";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: `${sitio.nombre} · Cafetería en ${sitio.ciudad}`,
    template: `%s · ${sitio.nombre}`,
  },
  description: `${sitio.lema} ${sitio.descripcion}`,
  openGraph: {
    title: sitio.nombre,
    description: sitio.lema,
    images: [fotos.portada],
    locale: "es_BO",
  },
};

// Datos estructurados para buscadores (cafetería local).
const datosLocal = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: sitio.nombre,
  description: sitio.descripcion,
  image: fotos.portada,
  address: {
    "@type": "PostalAddress",
    streetAddress: sitio.direccion,
    addressLocality: sitio.ciudad,
    addressCountry: "BO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: Number(sitio.mapa.split(",")[0]),
    longitude: Number(sitio.mapa.split(",")[1]),
  },
  telephone: `+${sitio.whatsapp}`,
  servesCuisine: "Café",
  priceRange: "Bs 10 – 30",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-crema text-cafe min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(datosLocal) }}
        />
        <Cabecera />
        <main>{children}</main>
        <Pie />
        <BotonWhatsapp />
      </body>
    </html>
  );
}
