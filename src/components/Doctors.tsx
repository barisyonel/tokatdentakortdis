import Image from "next/image";
import Link from "next/link";
import { doctors } from "@/lib/doctors";

export function DoctorPair({ level: H = "h3" }: { level?: "h2" | "h3" }) {
  return (
    <ul className="pair">
      {doctors.map((d) => (
        <li key={d.slug}>
          <Link href={`/hekimlerimiz/${d.slug}`} className="doctor">
            <span className="portrait">
              <Image src={d.photo.src} width={d.photo.width} height={d.photo.height} alt={`${d.name}, Dentakort Tokat diş hekimi`} sizes="(max-width: 800px) 92vw, 420px" />
            </span>
            <H className="doctor-name">{d.name}</H>
            <span className="doctor-meta">{d.school}, {d.year}</span>
            <span className="doctor-meta">{d.summary}</span>
            <span className="text-link">Özgeçmişi okuyun</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
