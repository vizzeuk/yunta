import type { Metadata, Viewport } from "next";
import { Figtree, JetBrains_Mono, Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const descripcion =
  "Yunta arma equipos de founders: la IA lee quién eres, te muestra con quién podrías construir y Postgres libera el contacto solo cuando el match es mutuo.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://yunta-rho.vercel.app"),
  title: "Yunta · Encuentra a tu yunta para construir",
  description: descripcion,
  applicationName: "Yunta",
  openGraph: {
    title: "Yunta · Encuentra a tu yunta para construir",
    description: descripcion,
    siteName: "Yunta",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yunta · Encuentra a tu yunta para construir",
    description: descripcion,
  },
};

export const viewport: Viewport = {
  themeColor: "#2f6bff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${nunito.variable} ${figtree.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
