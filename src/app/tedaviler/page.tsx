import type { Metadata } from "next";
import Image from "next/image";
import { Visit } from "@/components/Footer";
import { TreatmentTiles } from "@/components/TreatmentTiles";

export const metadata: Metadata = {
  title: "Tokat Diş Tedavileri",
  description: "Dentakort Tokat diş kliniğinde uygulanan tedaviler: implant, kanal tedavisi, zirkonyum, lamina, gülüş tasarımı, diş beyazlatma, cerrahi ve çene eklemi.",
  alternates: { canonical: "/tedaviler" },
};

export default function Page() {
  return (
    <>
      <div className="page-head photo-head compact">
        <Image src="/img/lamina.webp" alt="" fill sizes="100vw" preload style={{ objectPosition: "50% 55%" }} />
        <div className="wrap">
        <h1 className="display">Tokat’ta diş tedavileri</h1>
        <p className="lead">Her tedavinin ne zaman gerektiğini, nasıl ilerlediğini ve hangi hekimimizin uyguladığını okuyun.</p>
      </div></div>
      <div className="section wrap"><TreatmentTiles level="h2" /></div>
      <Visit />
    </>
  );
}
