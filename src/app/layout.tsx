import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Ysabeau } from "next/font/google";
import { CallBar, Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { clinicSchema } from "@/lib/schema";
import { siteUrl } from "@/lib/clinic";
import "./globals.css";

const display = Ysabeau({ subsets: ["latin", "latin-ext"], variable: "--font-display" });
const body = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Dentakort Diş Kliniği | Tokat Diş Kliniği ve Diş Doktoru", template: "%s | Dentakort Tokat" },
  description:
    "Tokat Merkez’deki Dentakort Diş Kliniği: implant, kanal tedavisi, zirkonyum, estetik diş hekimliği. Dt. Samet Kütükcü ve Dt. Nadir Coşkun. 0540 356 60 06",
  openGraph: { type: "website", locale: "tr_TR", siteName: "Dentakort" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1d3a2c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#icerik">İçeriğe geçin</a>
        <Header />
        <main id="icerik">{children}</main>
        <Footer />
        <CallBar />
        <JsonLd data={clinicSchema} />
      </body>
    </html>
  );
}
