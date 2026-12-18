import type { Metadata } from "next";
import { DoctorPair } from "@/components/Doctors";
import { Visit } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tokat Diş Doktorları",
  description: "Dentakort Tokat diş kliniğinin diş hekimleri Dt. Samet Kütükcü ve Dt. Nadir Coşkun’un eğitimi, deneyimi ve çalışma alanları.",
  alternates: { canonical: "/hekimlerimiz" },
};

export default function Page() {
  return (
    <>
      <div className="page-head"><div className="wrap">
        <h1 className="display">Hekimlerimiz</h1>
        <p className="lead">Randevu almadan önce Tokat’ta sizi muayene edecek diş doktorunu tanıyın.</p>
      </div></div>
      <div className="section wrap"><DoctorPair level="h2" /></div>
      <Visit />
    </>
  );
}
