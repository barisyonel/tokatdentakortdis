import Link from "next/link";
import { treatments } from "@/lib/treatments";
import { ToothArt } from "./ToothScene";

/** Çizimler, üzerine gelindiğinde veya odaklanıldığında oynar. */
export function TreatmentTiles({ level: H = "h3" }: { level?: "h2" | "h3" }) {
  return (
    <ul className="tiles">
      {treatments.map((t) => (
        <li key={t.slug}><Link href={`/tedaviler/${t.slug}`}>
          <ToothArt slug={t.slug} />
          <H>{t.title}</H>
          <span>{t.short}</span>
        </Link></li>
      ))}
    </ul>
  );
}
