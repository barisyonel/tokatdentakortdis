"use client";

import { useState } from "react";
import type { Treatment } from "@/lib/treatments";

/* Çizimlerin durağan hâli son karedir; animasyonlar oraya doğru oynar.
   Böylece hareket azaltma tercihinde tamamlanmış tedavi görünür. */

const MOLAR = "M-36-50C-38-62-22-66-12-58C-5-53 5-53 12-58C22-66 38-62 36-50C38-30 32-12 30 0C30 22 26 50 16 56C8 58 8 34 4 22C2 16-2 16-4 22C-8 34-8 58-16 56C-26 50-30 22-30 0C-32-12-38-30-36-50Z";
const CROWN = "M-36-50C-38-62-22-66-12-58C-5-53 5-53 12-58C22-66 38-62 36-50C38-30 33-12 30 2Q0 8-30 2C-33-12-38-30-36-50Z";
const STUMP = "M-22-40Q0-48 22-40L27 0C30 22 26 50 16 56C8 58 8 34 4 22C2 16-2 16-4 22C-8 34-8 58-16 56C-26 50-30 22-27 0Z";
const PULP = "M-15-32C-10-38-4-32 0-32C4-32 10-38 15-32C18-18 17-4 18 8C19 26 17 42 15 48C12 42 12 22 7 12C4 6-4 6-7 12C-12 22-12 42-15 48C-17 42-19 26-18 8C-17-4-18-18-15-32Z";
const INCISOR = "M-24-46C-26-54 26-54 24-46C28-16 24 26 18 38Q0 46-18 38C-24 26-28-16-24-46Z";

const Tooth = ({ x = 0, faded = false, d = MOLAR }: { x?: number; faded?: boolean; d?: string }) => (
  <path d={d} transform={`translate(${x} 0)`} className={faded ? "t-tooth t-faded" : "t-tooth"} />
);

const Jaw = () => (
  <>
    <path className="t-gum" d="M-600 6H-160Q-126-6-84 4T0 4T84 4Q126-6 160 6H600V100H-600Z" />
    <path className="t-bone" d="M-600 26H-160Q-80 16 0 24T160 24H600V100H-600Z" />
  </>
);

const Screw = () => (
  <g>
    <path className="t-metal" d="M-11 2H11L9 50Q0 60-9 50Z" />
    <path className="t-thread" d="M-13 12L13 8M-13 21L13 17M-12 30L12 26M-11 39L11 35M-10 48L10 44" />
  </g>
);

const Neighbours = () => (<><Tooth x={-86} faded /><Tooth x={86} faded /></>);

const scenes: Record<string, React.ReactNode> = {
  "dis-muayenesi": (
    <><Jaw /><Neighbours /><Tooth />
      <g className="a-inspect"><path className="t-handle" d="M72-22L136 34" /><circle className="t-mirror" cx="58" cy="-34" r="19" /><path className="t-shine" d="M48-38Q52-46 60-46" /></g></>
  ),
  "protetik-dis-tedavisi": (
    <><Jaw /><Tooth x={-72} d={STUMP} /><Tooth x={72} d={STUMP} />
      <g className="a-drop"><Tooth x={-72} d={CROWN} /><Tooth d={CROWN} /><Tooth x={72} d={CROWN} /></g></>
  ),
  implant: (
    <><Jaw /><Neighbours /><g className="a-screw"><Screw /></g><path className="t-metal a-drop a-late" d="M-9 4L-7-30H7L9 4Z" /><g className="a-drop a-later"><Tooth d={CROWN} /></g></>
  ),
  "implant-ustu-protez": (
    <><Jaw />{[-72, 72].map((x) => <g key={x} transform={`translate(${x} 0)`}><Screw /><path className="t-metal" d="M-9 4L-7-30H7L9 4Z" /></g>)}
      <g transform="translate(0 -20)"><g className="a-drop"><Tooth x={-72} d={CROWN} /><Tooth d={CROWN} /><Tooth x={72} d={CROWN} /></g></g></>
  ),
  "kanal-tedavisi": (
    <><Jaw /><Neighbours /><Tooth /><path className="t-pulp" d={PULP} />
      <clipPath id="pulp-clip"><path d={PULP} /></clipPath>
      <g clipPath="url(#pulp-clip)"><rect className="t-fill a-fill" x="-24" y="-40" width="48" height="92" /></g>
      <g className="a-file"><path className="t-thread" d="M15-74V26" /><rect className="t-brass" x="10" y="-92" width="10" height="20" rx="3" /></g></>
  ),
  "gulus-tasarimi": (
    <g transform="translate(0 6)">
      <path className="t-gum" d="M-600-120H600V-34H150Q0 4-150-34H-600Z" />
      {[-112, -69, -24, 24, 69, 112].map((x, i) => (
        <g key={x} transform={`translate(${x} ${6 - Math.abs(x) / 9}) scale(${[0.74, 0.84, 0.96, 0.96, 0.84, 0.74][i]})`}><g className={`a-align a-align-${i}`}><path className="t-tooth" d={INCISOR} /></g></g>
      ))}
      <path className="t-smile a-draw" pathLength={1} d="M-136 34Q0 88 136 34" />
    </g>
  ),
  "agiz-dis-cene-cerrahisi": (
    <><Tooth x={-96} faded /><Tooth x={-18} faded />
      <path className="t-gum" d="M-600 6H-160Q-126-6-84 4T26 2Q84-34 160-30H600V100H-600Z" opacity=".7" /><path className="t-bone" d="M-600 26H-160Q-40 16 40 24T160 14H600V100H-600Z" opacity=".75" />
      <path className="t-socket" d="M58-8Q90-24 118 2Q108 44 88 50Q62 36 58-8Z" />
      <g className="a-extract"><path className="t-tooth" d={MOLAR} transform="translate(88 18) rotate(-42) scale(.72)" /></g></>
  ),
  "zirkonyum-porselen-kaplama": (
    <><Jaw /><Neighbours /><path className="t-stained" d={STUMP} /><g transform="translate(0 -24)"><g className="a-drop"><Tooth d={CROWN} /></g></g></>
  ),
  "masseter-botulinum-toksin": (
    <>
      <g className="a-clench-up">{[-78, 0, 78].map((x) => <path key={x} className="t-tooth" d={CROWN} transform={`translate(${x} -62) scale(1 -1)`} />)}</g>
      <g className="a-clench-down">{[-78, 0, 78].map((x) => <path key={x} className="t-tooth" d={CROWN} transform={`translate(${x} 74)`} />)}</g>
      <path className="t-splint a-slide" d="M-122-4Q-122-10-114-10H114Q122-10 122-4V18Q122 24 114 24H-114Q-122 24-122 18Z" />
    </>
  ),
  "lamina-veneer": (
    <><path className="t-tooth t-faded" d={INCISOR} transform="translate(-62 0) scale(1.2)" /><path className="t-tooth t-faded" d={INCISOR} transform="translate(62 0) scale(1.2)" />
      <path className="t-stained" d={INCISOR} transform="scale(1.2)" />
      <g className="a-slide"><path className="t-veneer" d={INCISOR} transform="scale(1.2)" /><path className="t-shine" d="M-18-44Q-21-14-17 18" /></g></>
  ),
  "cene-eklemi-tedavisi": (
    <g transform="translate(-6 -2)">
      <path className="t-bonefill" d="M-112 6C-128-64-48-92 20-84C84-78 108-42 94-18C84 0 92 8 78 14H-26C-40 14-44-4-58-6C-74-8-76 14-92 16Z" />
      {[-12, 12, 36, 60].map((x) => <path key={x} className="t-tooth" d={CROWN} transform={`translate(${x} 18) scale(.32 -.32)`} />)}
      <g className="a-hinge">
        <path className="t-bonefill" d="M-74 0C-66-10-52-6-52 6L-46 42H66C84 42 84 70 62 74H-34C-62 74-72 44-74 0Z" />
        {[-12, 12, 36, 60].map((x) => <path key={x} className="t-tooth" d={CROWN} transform={`translate(${x} 44) scale(.32)`} />)}
      </g>
      <circle className="t-ring a-pulse" cx="-62" cy="0" r="18" />
    </g>
  ),
  "dis-beyazlatma": (
    <><Jaw />{[-86, 86].map((x) => <path key={x} className="t-stained" d={MOLAR} transform={`translate(${x} 0)`} />)}<path d={MOLAR} className="t-tooth a-whiten" />
      <path className="t-spark a-spark" d="M46-70Q48-60 58-58Q48-56 46-46Q44-56 34-58Q44-60 46-70Z" /><path className="t-spark a-spark a-late" d="M-50-40Q-48.5-33-42-32Q-48.5-31-50-24Q-51.5-31-58-32Q-51.5-33-50-40Z" /></>
  ),
};

export const ToothArt = ({ slug, label }: { slug: string; label?: string }) => (
  <svg className="tooth-art" viewBox="-160 -100 320 190" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>{scenes[slug]}</svg>
);

export function ToothScene({ treatment, large = false }: { treatment: Pick<Treatment, "slug" | "title">; large?: boolean }) {
  const [run, setRun] = useState(0);
  return (
    <div className={large ? "scene scene-large" : "scene"}>
      <ToothArt key={`${treatment.slug}-${run}`} slug={treatment.slug} label={`${treatment.title}: işlemi gösteren çizim`} />
      <button type="button" className="replay" onClick={() => setRun(run + 1)}>Yeniden oynat</button>
    </div>
  );
}
