import { Hero } from "@/components/landing/Hero";
import { DemoTelefono } from "@/components/landing/DemoTelefono";
import { Ficha } from "@/components/landing/Ficha";
import { Descubrir } from "@/components/landing/Descubrir";
import { Equipo } from "@/components/landing/Equipo";
import { Feed } from "@/components/landing/Feed";
import { Cierre } from "@/components/landing/Cierre";
import { LiveFoundersProvider } from "@/lib/live";
import { I18nProvider } from "@/lib/i18n";

export default function Home() {
  return (
    <main className="flex-1 overflow-x-clip">
      <I18nProvider>
      <LiveFoundersProvider>
        <Hero />
        <DemoTelefono />
        <Ficha />
        <Descubrir />
        <div className="h-20 sm:h-28" />
        <Equipo />
        <Feed />
        <Cierre />
      </LiveFoundersProvider>
      </I18nProvider>
    </main>
  );
}
