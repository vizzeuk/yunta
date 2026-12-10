import { Hero } from "@/components/landing/Hero";
import { Ficha } from "@/components/landing/Ficha";
import { Descubrir } from "@/components/landing/Descubrir";
import { Equipo } from "@/components/landing/Equipo";
import { Feed } from "@/components/landing/Feed";
import { Base } from "@/components/landing/Base";
import { Cierre } from "@/components/landing/Cierre";
import { LiveFoundersProvider } from "@/lib/live";

export default function Home() {
  return (
    <main className="flex-1 overflow-x-clip">
      <LiveFoundersProvider>
        <Hero />
        <Ficha />
        <Descubrir />
        <div className="h-20 sm:h-28" />
        <Equipo />
        <Feed />
        <Base />
        <Cierre />
      </LiveFoundersProvider>
    </main>
  );
}
