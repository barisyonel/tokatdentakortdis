"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const steps = [
  { t: "İmplant yerleşir", d: "Titanyum vida, lokal anestezi altında eksik dişin kökünün yerine, çene kemiğine konur." },
  { t: "Dayanak bağlanır", d: "Kemikle kaynaşma tamamlanınca vidanın üzerine dişi taşıyacak ara parça takılır." },
  { t: "Diş tamamlanır", d: "Komşu dişlere göre hazırlanan kron yerine oturur ve kapanış kontrol edilir." },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => 1 - (1 - n) ** 3;

const move = (part: number, distance: number) => ({ transform: `translateY(calc(var(--part-${part}, 0) * -${distance}px))` });

/** Kaydırdıkça implantın üç parçası kemikten krona doğru birleşir. */
export function ImplantStory() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const p = clamp(-box.top / (box.height - innerHeight));
      const parts = [clamp((p + 0.12) / 0.36), clamp((p - 0.32) / 0.24), clamp((p - 0.62) / 0.26)];
      parts.forEach((v, i) => el.style.setProperty(`--part-${i}`, String(1 - ease(v))));
      setStep(p < 0.32 ? 0 : p < 0.62 ? 1 : 2);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);

  return (
    <section className="story" ref={ref}>
      <div className="story-stick">
        <div className="wrap story-grid">
          <div className="story-copy">
            <h2 className="display">Bir implant, üç parça</h2>
            <ol>
              {steps.map((s, i) => (
                <li key={s.t} className={i === step ? "on" : undefined}><h3>{s.t}</h3><p>{s.d}</p></li>
              ))}
            </ol>
            <Link className="text-link" href="/tedaviler/implant">İmplant tedavisini okuyun</Link>
          </div>
          <svg className="story-art" viewBox="-420 150 840 830" role="img" aria-label="İmplant vidası, dayanak ve kronun çene kemiğinde birleşmesi">
            <defs>
              <pattern id="bone" width="46" height="40" patternUnits="userSpaceOnUse">
                <path d="M6 8q6-6 12 0t-4 10q-12 2-8-10M30 26q8-4 10 4t-8 6q-8-4-2-10M28 4q5-2 6 3t-6 2" fill="none" stroke="#c9b88f" strokeWidth="1.4" opacity=".5" />
              </pattern>
            </defs>
            <linearGradient id="fade"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient>
            <mask id="tissue" maskUnits="userSpaceOnUse" x="-520" y="300" width="2400" height="1600"><rect x="-520" y="300" width="240" height="1600" fill="url(#fade)" /><rect x="-281" y="300" width="2200" height="1600" fill="#fff" /></mask>
            <g mask="url(#tissue)">
            <path d="M-520 520H-420Q-300 455-190 505Q-110 470 0 486Q110 470 190 505Q300 455 420 520H1800V1800H-520Z" fill="#a9695c" />
            <path d="M-520 590H-420Q-300 530-190 575Q-90 548 0 552Q90 548 190 575Q300 530 420 590H1800V1800H-520Z" fill="#e2d3ae" />
            <path d="M-520 590H-420Q-300 530-190 575Q-90 548 0 552Q90 548 190 575Q300 530 420 590H1800V1800H-520Z" fill="url(#bone)" />
            </g>
            {[-290, 290].map((x) => (
              <path key={x} transform={`translate(${x} 520) scale(3.5)`} className="story-tooth"
                d="M-36-50C-38-62-22-66-12-58C-5-53 5-53 12-58C22-66 38-62 36-50C38-30 32-12 30 0C30 22 26 74 16 84C8 86 8 44 4 28C2 20-2 20-4 28C-8 44-8 86-16 84C-26 74-30 22-30 0C-32-12-38-30-36-50Z" />
            ))}
            <path d="M-66 556Q0 540 66 556L58 900Q0 968-58 900Z" fill="#7d5a45" opacity=".35" />
            <image href="/img/implant/vida.webp" x="-91" y="547" width="180" height="396" style={move(0, 860)} />
            <image href="/img/implant/dayanak.webp" x="-84" y="380" width="170" height="257" style={move(1, 700)} />
            {/* Vidanın ön kenarı dayanağın önünde kalır, parça içine girmiş görünür. */}
            <clipPath id="rim"><path d="M-95 571H-61A59 17 0 0 0 57 571H95V950H-95Z" /></clipPath>
            <g style={move(0, 860)}><image href="/img/implant/vida.webp" x="-91" y="547" width="180" height="396" clipPath="url(#rim)" /></g>
            <image href="/img/implant/kron.webp" x="-139" y="288" width="284" height="234" style={move(2, 600)} />
          </svg>
        </div>
      </div>
    </section>
  );
}
