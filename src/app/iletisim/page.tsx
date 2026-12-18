import type { Metadata } from "next";
import { Visit } from "@/components/Footer";

export const metadata: Metadata = {
  title: "İletişim ve Yol Tarifi",
  description: "Dentakort Tokat Diş Kliniği: Kaşıkcıbağları Mah. Vali Ayhan Çevik Bulvarı 69/A, Tokat Merkez. Telefon 0540 356 60 06. Pazartesi – Cumartesi 08:00 – 18:30.",
  alternates: { canonical: "/iletisim" },
};

export default function Page() {
  return <Visit as="h1" />;
}
