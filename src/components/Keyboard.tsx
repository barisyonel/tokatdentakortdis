"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { telHref } from "@/lib/clinic";
import { doctors } from "@/lib/doctors";
import { treatments, type Treatment } from "@/lib/treatments";
import { ToothScene } from "./ToothScene";

const BLACK = new Set([1, 3, 6, 8, 10]);
/** Beyaz tuş sırası. Siyah tuşlar solundaki beyaz tuşun basamağını paylaşır. */
const STEP = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];

/** Beyaz tuşların ucu gerçek diş biçimlerini izler: küçük azı, köpek, yan kesici, orta kesici. */
const TIPS = {
  premolar: "M2 0H98V158C98 184 88 198 73 198C63 198 58 189 50 189C42 189 37 198 27 198C12 198 2 184 2 158Z",
  canine: "M2 0H98V154C98 178 82 190 64 197Q50 202 36 197C18 190 2 178 2 154Z",
  lateral: "M2 0H98V160C98 186 80 198 50 198C20 198 2 186 2 160Z",
  central: "M2 0H98V168C98 190 90 197 74 198Q50 200 26 198C10 197 2 190 2 168Z",
};
const TIP_BY_STEP = [TIPS.premolar, TIPS.canine, TIPS.lateral, TIPS.central, TIPS.lateral, TIPS.canine, TIPS.premolar];

function ToothShape({ d, wide }: { d: string; wide: string }) {
  const body = (path: string) => (
    <>
      <path d={path} fill="url(#enamel)" />
      <path d={path} fill="url(#enamel-side)" />
      <path d="M14 0H24V150Q22 172 18 160Q14 150 14 130Z" fill="#fff" opacity=".4" />
    </>
  );
  return (
    <>
      <svg className="tooth tooth-tall" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true">{body(d)}</svg>
      <svg className="tooth tooth-wide" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
        <g transform="matrix(0 1 1 0 0 0)">{body(wide)}</g>
      </svg>
    </>
  );
}

export function Keyboard({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(2);
  const [plays, setPlays] = useState(0);
  const sheet = useRef<HTMLDivElement>(null);

  /** Telefonda çizim ekran dışında kalabilir; seçince görünür alana getirilir. */
  const select = (note: number) => {
    setActive(note);
    setPlays(plays + 1);
    const box = sheet.current?.getBoundingClientRect();
    if (box && box.top < 0) sheet.current?.scrollIntoView({ block: "start" });
  };
  const current = treatments[active];

  const renderKey = (t: Treatment) => {
    const black = BLACK.has(t.note);
    const step = STEP[t.note];
    return (
      <button
        key={t.slug}
        type="button"
        className={black ? "key key-black" : "key key-white"}
        style={{ "--step": step } as React.CSSProperties}
        aria-pressed={active === t.note}
        onClick={() => select(t.note)}
      >
        {!black && <ToothShape d={TIP_BY_STEP[step]} wide={step === 3 ? TIPS.central : TIPS.lateral} />}
        <span className="key-label">{t.keyLabel}</span>
      </button>
    );
  };

  return (
    <>
      <div className="hero-top wrap">
        <div className="hero-copy">
          {children}
          <div className="actions">
            <Link className="btn btn-brass" href="/randevu">Randevu al</Link>
            <a className="btn btn-line" href={telHref}>Hemen ara</a>
          </div>
        </div>
        <div className="sheet" ref={sheet}>
          <ToothScene key={plays} treatment={current} />
          <div className="sheet-body">
            <div aria-live="polite">
              <p className="sheet-title">{current.title}</p>
              <p className="sheet-text">{current.short}</p>
              <p className="sheet-doctors">{doctors.filter((d) => current.doctors.includes(d.slug)).map((d) => d.name).join(" ve ")}</p>
            </div>
            <div className="sheet-links">
              <Link className="text-link" href={`/tedaviler/${current.slug}`}>Tedaviyi inceleyin</Link>
              <Link className="text-link" href={`/randevu?konu=${current.slug}`}>Bu konuda randevu al</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="piano">
        <div className="piano-bar wrap"><p id="piano-help">Her diş bir tedavi. Birine dokunun, nasıl yapıldığını yukarıda izleyin.</p></div>
        <svg width="0" height="0" className="defs" aria-hidden="true">
          <defs>
            <linearGradient id="enamel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#b9bfae" /><stop offset=".09" stopColor="#e9ebe1" /><stop offset=".5" stopColor="#fbfbf7" /><stop offset=".86" stopColor="#ffffff" /><stop offset="1" stopColor="#dde5e3" />
            </linearGradient>
            <linearGradient id="enamel-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#5d6a55" stopOpacity=".3" /><stop offset=".1" stopColor="#5d6a55" stopOpacity="0" /><stop offset=".85" stopColor="#5d6a55" stopOpacity="0" /><stop offset="1" stopColor="#4b5744" stopOpacity=".42" />
            </linearGradient>
          </defs>
        </svg>
        <div className="keys" role="group" aria-label="Tedaviler" aria-describedby="piano-help">{treatments.map(renderKey)}</div>
      </div>
    </>
  );
}
