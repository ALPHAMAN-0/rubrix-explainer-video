// ইলাস্ট্রেশন-কিট: আইকন-ধাঁচ ফ্ল্যাট ২ডি বস্তু। অরিজিন (0,0) = নিচের মাঝ (মাটির সংস্পর্শ), ব্যতিক্রম লেখা আছে।
import React from "react";
import { theme as T, alpha } from "../theme";
import { BN, EN } from "../fonts";
import { useT } from "../components/ui";
import { hash, clamp01 } from "../motion";

const S = (w = 4) => ({ stroke: T.line, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

/* ───────── মানুষ ───────── */
export type Pose = "stand" | "point" | "hold" | "tap" | "cheer";
export const Person: React.FC<{ kind?: "teacher" | "student"; pose?: Pose; scale?: number; tired?: number; happy?: boolean; cloth?: string; sleep?: boolean; holdColor?: string }> =
  ({ kind = "student", pose = "stand", scale = 1, tired = 0, happy = false, cloth, sleep = false, holdColor = T.paper }) => {
    const { t } = useT();
    const teacher = kind === "teacher";
    const body = cloth ?? (teacher ? T.saree : T.uniform);
    const skin = teacher ? T.skin : T.skin2;
    const arm = (d: string) => (<><path d={d} stroke={T.line} strokeWidth={22} strokeLinecap="round" fill="none" /><path d={d} stroke={teacher ? body : T.uniform} strokeWidth={14} strokeLinecap="round" fill="none" /></>);
    const blink = (t % 3.7) < 0.12;
    const eyeY = -170;
    return (
      <g transform={`scale(${scale})`}>
        {/* পা / শাড়ির নিচের অংশ */}
        {teacher ? (
          <path d="M -36 -78 L -44 0 L 44 0 L 36 -78 Z" fill={body} {...S()} />
        ) : (<>
          <rect x={-23} y={-74} width={19} height={74} rx={9} fill={T.pants} {...S()} />
          <rect x={4} y={-74} width={19} height={74} rx={9} fill={T.pants} {...S()} /></>)}
        {/* হাত (স্থির রূপ) */}
        {pose === "stand" && (<>{arm("M -38 -128 L -44 -76")}{arm("M 38 -128 L 44 -76")}</>)}
        {pose === "point" && (<>{arm("M -38 -128 L -44 -76")}{arm("M 34 -124 L 104 -146")}</>)}
        {pose === "tap" && (<>{arm("M -38 -128 L -44 -76")}{arm("M 34 -124 L 92 -104")}</>)}
        {pose === "cheer" && (<>{arm("M -36 -126 L -70 -186")}{arm("M 36 -126 L 70 -186")}</>)}
        {pose === "hold" && (<>
          {arm("M -32 -124 L 2 -98")}{arm("M 32 -124 L 2 -98")}
          <g transform="translate(-4 -134) rotate(-6)"><rect x={-26} y={-6} width={56} height={44} rx={4} fill={holdColor} {...S(3)} /><path d="M -16 6 H 20 M -16 16 H 14 M -16 26 H 18" stroke={T.paperLine} strokeWidth={3} /></g>
        </>)}
        {/* ধড় */}
        <rect x={-34} y={-146} width={68} height={82} rx={26} fill={body} {...S()} />
        {teacher && <path d="M -30 -138 L 32 -78" stroke={T.sareeTrim} strokeWidth={9} strokeLinecap="round" />}
        {!teacher && <path d="M -8 -144 L 0 -128 L 8 -144" stroke={T.line} strokeWidth={3} fill="none" />}
        {/* মাথা */}
        {teacher && <circle cx={22} cy={-198} r={15} fill={T.hair} {...S(3)} />}
        <circle cx={0} cy={-176} r={30} fill={skin} {...S()} />
        <path d={teacher ? "M -31 -176 Q -30 -210 0 -210 Q 30 -210 31 -176 Q 10 -198 -31 -176 Z" : "M -31 -178 Q -28 -212 2 -210 Q 30 -208 31 -180 Q 18 -194 -6 -190 Q -20 -186 -31 -178 Z"} fill={T.hair} />
        {/* মুখ */}
        {sleep ? (<><path d="M -15 -172 Q -10 -168 -5 -172 M 5 -172 Q 10 -168 15 -172" stroke={T.line} strokeWidth={3} fill="none" /></>)
          : tired > 0.5 || blink ? (<><path d="M -15 -171 H -5 M 5 -171 H 15" stroke={T.line} strokeWidth={3.5} strokeLinecap="round" /></>)
          : (<><circle cx={-10} cy={eyeY} r={3.6} fill={T.line} /><circle cx={10} cy={eyeY} r={3.6} fill={T.line} /></>)}
        {tired > 0.5 && <path d="M -17 -164 Q -10 -161 -4 -164 M 4 -164 Q 10 -161 17 -164" stroke={alpha(T.line, 0.5)} strokeWidth={2.5} fill="none" />}
        {happy ? <path d="M -11 -160 Q 0 -149 11 -160" stroke={T.line} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          : tired > 0.5 ? <path d="M -8 -156 Q 0 -160 8 -156" stroke={T.line} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          : <path d="M -8 -158 Q 0 -153 8 -158" stroke={T.line} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      </g>
    );
  };

/** বাস্ট-আইকন (ভিড়ের জন্য): (0,0) = কাঁধের নিচের মাঝ */
export const Bust: React.FC<{ color: string; skin?: string; scale?: number; bun?: boolean }> = ({ color, skin = T.skin2, scale = 1, bun }) => (
  <g transform={`scale(${scale})`}>
    <path d="M -34 0 Q -34 -46 0 -46 Q 34 -46 34 0 Z" fill={color} {...S(3)} />
    {bun && <circle cx={14} cy={-88} r={9} fill={T.hair} />}
    <circle cx={0} cy={-66} r={20} fill={skin} {...S(3)} />
    <path d="M -21 -66 Q -20 -90 0 -89 Q 20 -88 21 -68 Q 8 -80 -21 -66 Z" fill={T.hair} />
  </g>
);

/* ───────── খাতা (উত্তরপত্র) — অরিজিন = কেন্দ্র ───────── */
export const Khata: React.FC<{ w?: number; h?: number; score?: string; scoreColor?: string; scoreP?: number; lines?: number; writeP?: number; typed?: number; seed?: number; shade?: number; redLine?: number; name?: string; highlight?: number[]; hlColor?: string; children?: React.ReactNode }> =
  ({ w = 260, h = 340, score, scoreColor = T.bad, scoreP = 1, lines = 7, writeP = 1, typed = 0, seed = 1, shade = 0, redLine = 0, name, highlight = [], hlColor = T.warn, children }) => {
    const x0 = -w / 2, y0 = -h / 2;
    const top = y0 + (name ? 74 : 56);
    const gap = (h - (top - y0) - 26) / lines;
    return (
      <g>
        <rect x={x0 + 8} y={y0 + 10} width={w} height={h} rx={10} fill={alpha(T.line, 0.35)} />
        <rect x={x0} y={y0} width={w} height={h} rx={10} fill={T.paper} {...S(4)} />
        <line x1={x0 + 34} y1={y0 + 6} x2={x0 + 34} y2={y0 + h - 6} stroke={alpha(T.bad, 0.55)} strokeWidth={2.5} />
        {name && <text x={x0 + 48} y={y0 + 46} fontFamily={BN} fontWeight={700} fontSize={26} fill={T.ink}>{name}</text>}
        {Array.from({ length: lines }).map((_, i) => {
          const y = top + i * gap;
          const len = (w - 70) * (0.62 + 0.35 * hash(seed * 17 + i));
          const lp = clamp01(writeP * lines - i);
          const isHl = highlight.includes(i);
          // হাতের লেখা: ঢেউ খেলানো রেখা; typed: সোজা ব্লক
          const pts: string[] = [];
          const n = Math.max(2, Math.floor(len / 14));
          for (let k = 0; k <= n; k++) { const xx = x0 + 46 + (len * k) / n; const yy = y + Math.sin(k * 1.9 + seed + i) * 4 + (hash(seed + i * 9 + k) - 0.5) * 3; pts.push(`${k === 0 ? "M" : "L"} ${xx.toFixed(1)} ${yy.toFixed(1)}`); }
          return (
            <g key={i}>
              <line x1={x0 + 40} y1={y + 12} x2={x0 + w - 14} y2={y + 12} stroke={T.paperLine} strokeWidth={1.5} opacity={0.6} />
              {isHl && <rect x={x0 + 40} y={y - 14} width={len + 14} height={26} rx={6} fill={alpha(hlColor, 0.28)} stroke={hlColor} strokeWidth={2.5} />}
              <path d={pts.join(" ")} stroke={T.ink} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray={len * 1.3} strokeDashoffset={len * 1.3 * (1 - lp)} opacity={1 - typed} />
              {typed > 0 && <rect x={x0 + 46} y={y - 7} width={len * typed} height={12} rx={4} fill={alpha(T.flow, 0.85)} />}
            </g>
          );
        })}
        {redLine > 0 && <path d={`M ${x0 + 50} ${top + gap * 2.2} Q ${x0 + w * 0.5} ${top + gap * 1.4} ${x0 + w - 30} ${top + gap * 2.6}`} stroke={T.bad} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={w * 1.2} strokeDashoffset={w * 1.2 * (1 - redLine)} />}
        {score && (
          <g transform={`translate(${x0 + w - 50} ${y0 + 46}) scale(${0.6 + 0.4 * scoreP})`} opacity={clamp01(scoreP * 1.5)}>
            <circle r={36} fill="none" stroke={scoreColor} strokeWidth={4.5} strokeDasharray={240} strokeDashoffset={240 * (1 - clamp01(scoreP))} transform="rotate(-80)" />
            <text y={14} textAnchor="middle" fontFamily={BN} fontWeight={700} fontSize={score.length > 2 ? 30 : 42} fill={scoreColor}>{score}</text>
          </g>
        )}
        {shade > 0 && <rect x={x0} y={y0} width={w} height={h} rx={10} fill="url(#shadeGrad)" opacity={shade} />}
        {children}
      </g>
    );
  };
export const ShadeDefs = () => (
  <defs>
    <linearGradient id="shadeGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity={0.05} />
      <stop offset="0.55" stopColor="#000" stopOpacity={0.15} />
      <stop offset="1" stopColor="#000" stopOpacity={0.62} />
    </linearGradient>
  </defs>
);

/** খাতার স্তূপ: (0,0) = নিচের মাঝ */
export const KhataStack: React.FC<{ n?: number; w?: number; th?: number; seed?: number }> = ({ n = 10, w = 220, th = 9, seed = 3 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const dx = (hash(seed + i * 7) - 0.5) * 16;
      return <rect key={i} x={-w / 2 + dx} y={-(i + 1) * th} width={w} height={th + 1} rx={3} fill={i % 2 ? T.paper : "#DCE3EE"} stroke={T.line} strokeWidth={2.5} />;
    })}
  </g>
);

/* ───────── সময় ───────── */
/** অ্যানালগ ঘড়ি: অরিজিন = কেন্দ্র; hour দশমিকসহ (১১.৫ = ১১:৩০) */
export const Clock: React.FC<{ r?: number; hour: number; ring?: string }> = ({ r = 70, hour, ring = T.data }) => {
  const ha = ((hour % 12) / 12) * 360, ma = ((hour % 1) * 360);
  return (
    <g>
      <circle r={r + 10} fill={alpha(ring, 0.12)} />
      <circle r={r} fill={T.surface} stroke={ring} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * r * 0.78} y1={-Math.cos(a) * r * 0.78} x2={Math.sin(a) * r * 0.9} y2={-Math.cos(a) * r * 0.9} stroke={T.muted} strokeWidth={i % 3 ? 2.5 : 5} strokeLinecap="round" />; })}
      <line x1={0} y1={0} x2={0} y2={-r * 0.48} stroke={T.text} strokeWidth={7} strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.72} stroke={ring} strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${ma})`} />
      <circle r={6} fill={T.text} />
    </g>
  );
};
export const Moon: React.FC<{ r?: number }> = ({ r = 46 }) => {
  const id = `moon${r}`;
  return (
    <g>
      <defs><mask id={id}><rect x={-r * 2} y={-r * 2} width={r * 4} height={r * 4} fill="#fff" /><circle cx={r * 0.55} cy={-r * 0.3} r={r * 0.85} fill="#000" /></mask></defs>
      <circle r={r * 1.7} fill={alpha("#F4E7B8", 0.07)} />
      <circle r={r} fill="#F4E7B8" mask={`url(#${id})`} />
    </g>
  );
};
export const Sun: React.FC<{ r?: number }> = ({ r = 40 }) => {
  const { t } = useT();
  return (<g><g transform={`rotate(${t * 12})`}>{Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={-r * 1.35} x2={0} y2={-r * 1.75} stroke={T.accent} strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 36})`} />)}</g><circle r={r} fill={T.accent} {...S(3)} /></g>);
};
export const Hourglass: React.FC<{ p: number; h?: number }> = ({ p, h = 150 }) => {
  const w = h * 0.62, hh = h / 2;
  const top = (1 - p) * (hh - 10), bot = p * (hh - 10);
  return (
    <g transform={`translate(0 ${-h / 2})`}>
      <rect x={-w / 2 - 10} y={-hh - 12} width={w + 20} height={12} rx={4} fill={T.wood} {...S(3)} />
      <rect x={-w / 2 - 10} y={hh} width={w + 20} height={12} rx={4} fill={T.wood} {...S(3)} />
      <path d={`M ${-w / 2} ${-hh} L ${w / 2} ${-hh} L 6 -4 L 6 4 L ${w / 2} ${hh} L ${-w / 2} ${hh} L -6 4 L -6 -4 Z`} fill={alpha(T.data, 0.12)} {...S(4)} />
      <path d={`M ${-(w / 2) * (top / hh)} ${-top - 4} L ${(w / 2) * (top / hh)} ${-top - 4} L 0 -4 Z`} fill={T.accent} />
      <path d={`M ${-w / 2 + 4} ${hh - 2} L ${w / 2 - 4} ${hh - 2} L ${w / 2 * 0.3} ${hh - 2 - bot} L ${-w / 2 * 0.3} ${hh - 2 - bot} Z`} fill={T.accent} />
      {p < 0.98 && <line x1={0} y1={-4} x2={0} y2={hh - 2 - bot} stroke={T.accent} strokeWidth={3} strokeDasharray="4 6" />}
    </g>
  );
};
export const Calendar: React.FC<{ label: string; w?: number }> = ({ label, w = 150 }) => (
  <g transform={`translate(${-w / 2} ${-w})`}>
    <rect width={w} height={w} rx={14} fill={T.paper} {...S(4)} />
    <path d={`M 0 14 Q 0 0 14 0 H ${w - 14} Q ${w} 0 ${w} 14 V 40 H 0 Z`} fill={T.bad} {...S(4)} />
    <circle cx={w * 0.3} cy={0} r={6} fill={T.line} /><circle cx={w * 0.7} cy={0} r={6} fill={T.line} />
    <text x={w / 2} y={w * 0.72} textAnchor="middle" fontFamily={BN} fontWeight={700} fontSize={w * 0.26} fill={T.ink}>{label}</text>
  </g>
);

/* ───────── জায়গা ও আসবাব ───────── */
export const School: React.FC<{ w?: number; h?: number; lit?: boolean }> = ({ w = 520, h = 300, lit = true }) => {
  const { t } = useT();
  const wave = (k: number) => Math.sin(t * 4 + k) * 6;
  return (
    <g>
      {/* পতাকা */}
      <line x1={-w / 2 + 40} y1={-h - 150} x2={-w / 2 + 40} y2={-h} stroke={T.muted} strokeWidth={5} />
      <path d={`M ${-w / 2 + 42} ${-h - 148} Q ${-w / 2 + 75} ${-h - 148 + wave(0)} ${-w / 2 + 112} ${-h - 146} L ${-w / 2 + 112} ${-h - 100} Q ${-w / 2 + 75} ${-h - 102 + wave(1)} ${-w / 2 + 42} ${-h - 102} Z`} fill="#1E8A4C" {...S(3)} />
      <circle cx={-w / 2 + 74} cy={-h - 124} r={13} fill="#E0453A" />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={T.surfaceHi} {...S(4)} />
      <path d={`M ${-w / 2 - 24} ${-h} L 0 ${-h - 96} L ${w / 2 + 24} ${-h} Z`} fill={T.surface} {...S(4)} />
      <circle cx={0} cy={-h - 42} r={22} fill={T.paper} {...S(3)} />
      <path d={`M 0 ${-h - 56} V ${-h - 42} L 10 ${-h - 36}`} stroke={T.ink} strokeWidth={3} fill="none" />
      {[-1, 1].map((sgn) => [0, 1].map((row) => [0, 1].map((c) => (
        <rect key={`${sgn}${row}${c}`} x={sgn * (70 + c * 90) - 30} y={-h + 40 + row * 110} width={60} height={70} rx={6} fill={lit && (row + c) % 2 === 0 ? alpha(T.accent, 0.5) : alpha(T.data, 0.18)} {...S(3)} />
      ))))}
      <rect x={-44} y={-120} width={88} height={120} rx={8} fill={T.woodDark} {...S(4)} />
    </g>
  );
};
export const Desk: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <g>
    <rect x={-w / 2} y={-130} width={w} height={22} rx={6} fill={T.wood} {...S(4)} />
    <rect x={-w / 2 + 26} y={-108} width={18} height={108} fill={T.woodDark} {...S(3)} />
    <rect x={w / 2 - 44} y={-108} width={18} height={108} fill={T.woodDark} {...S(3)} />
  </g>
);
export const Lamp: React.FC<{ on?: number }> = ({ on = 1 }) => {
  const { t } = useT();
  const fl = 0.85 + Math.sin(t * 3) * 0.05;
  return (
    <g>
      <path d="M -30 0 L 30 0 L 20 -12 L -20 -12 Z" fill={T.surfaceHi} {...S(3)} />
      <path d="M 0 -12 L -20 -120 L 40 -150" stroke={T.muted} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 20 -170 L 80 -138 L 52 -112 Z" fill={T.accent} {...S(3)} />
      <path d="M 66 -125 L 210 60 L -40 60 Z" fill={alpha(T.accent, 0.12 * on * fl)} />
    </g>
  );
};
export const House: React.FC<{ lightOn?: number; w?: number }> = ({ lightOn = 0, w = 300 }) => (
  <g>
    <rect x={-w / 2} y={-w * 0.62} width={w} height={w * 0.62} rx={6} fill={T.surfaceHi} {...S(4)} />
    <path d={`M ${-w / 2 - 22} ${-w * 0.62} L 0 ${-w * 1.02} L ${w / 2 + 22} ${-w * 0.62} Z`} fill={T.surface} {...S(4)} />
    <rect x={-w * 0.36} y={-w * 0.48} width={w * 0.26} height={w * 0.22} rx={5} fill={lightOn > 0 ? alpha(T.accent, 0.25 + 0.5 * lightOn) : alpha(T.night, 1)} {...S(3)} />
    <rect x={w * 0.1} y={-w * 0.48} width={w * 0.26} height={w * 0.22} rx={5} fill={alpha(T.night, 1)} {...S(3)} />
    <rect x={-w * 0.08} y={-w * 0.3} width={w * 0.16} height={w * 0.3} rx={5} fill={T.woodDark} {...S(3)} />
  </g>
);

/* ───────── ডিভাইস ───────── */
/** ফোন: অরিজিন = কেন্দ্র; children = স্ক্রিনের ভেতর (স্ক্রিনের বাঁ-ওপর কোণ থেকে স্থানাঙ্ক) */
export const Phone: React.FC<{ w?: number; h?: number; children?: React.ReactNode; screen?: string }> = ({ w = 180, h = 340, children, screen = T.bg }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={T.surfaceHi} {...S(5)} />
    <rect x={-w / 2 + 12} y={-h / 2 + 30} width={w - 24} height={h - 60} rx={10} fill={screen} />
    <rect x={-18} y={-h / 2 + 12} width={36} height={8} rx={4} fill={T.line} />
    <g transform={`translate(${-w / 2 + 12} ${-h / 2 + 30})`}>{children}</g>
  </g>
);
/** ল্যাপটপ: অরিজিন = বেসের নিচের মাঝ; children = স্ক্রিনের ভেতর */
export const Laptop: React.FC<{ w?: number; children?: React.ReactNode }> = ({ w = 420, children }) => {
  const h = w * 0.6;
  return (
    <g>
      <rect x={-w / 2} y={-h - 22} width={w} height={h} rx={16} fill={T.surfaceHi} {...S(5)} />
      <rect x={-w / 2 + 16} y={-h - 6} width={w - 32} height={h - 32} rx={6} fill={T.bg} />
      <g transform={`translate(${-w / 2 + 16} ${-h - 6})`}>{children}</g>
      <path d={`M ${-w / 2 - 40} -22 H ${w / 2 + 40} L ${w / 2 + 20} 0 H ${-w / 2 - 20} Z`} fill={T.surface} {...S(5)} />
    </g>
  );
};
export const Scanner: React.FC<{ w?: number; scan?: number }> = ({ w = 300, scan = 0 }) => (
  <g>
    <rect x={-w / 2} y={-90} width={w} height={90} rx={14} fill={T.surfaceHi} {...S(4)} />
    <rect x={-w / 2 + 6} y={-112} width={w - 12} height={24} rx={8} fill={T.surface} {...S(4)} />
    <rect x={-w / 2 + 20} y={-60} width={w - 40} height={10} rx={5} fill={alpha(T.data, 0.3 + 0.6 * scan)} />
    <circle cx={w / 2 - 30} cy={-24} r={7} fill={scan > 0 ? T.good : T.muted} />
  </g>
);
export const Gear: React.FC<{ r?: number; teeth?: number; speed?: number; color?: string }> = ({ r = 40, teeth = 9, speed = 60, color = T.accent }) => {
  const { t } = useT();
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) { const a = (i / (teeth * 2)) * Math.PI * 2; const rr = i % 2 ? r : r * 1.22; pts.push(`${Math.cos(a - 0.12) * rr},${Math.sin(a - 0.12) * rr} ${Math.cos(a + 0.12) * rr},${Math.sin(a + 0.12) * rr}`); }
  return (<g transform={`rotate(${t * speed})`}><polygon points={pts.join(" ")} fill={color} {...S(3)} /><circle r={r * 0.38} fill={T.surface} {...S(3)} /></g>);
};
/** Rubrix ইঞ্জিন (সার্ভার-বাক্স): অরিজিন = নিচের মাঝ */
export const Engine: React.FC<{ w?: number; h?: number; on?: number; label?: string }> = ({ w = 300, h = 260, on = 1, label = "Rubrix" }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={26} fill={T.surfaceHi} stroke={T.accent} strokeWidth={4} />
    {[0, 1, 2].map((i) => (<g key={i}><rect x={-w / 2 + 24} y={-h + 92 + i * 46} width={w - 48} height={32} rx={8} fill={T.surface} /><circle cx={w / 2 - 44} cy={-h + 108 + i * 46} r={6} fill={on > 0.5 && i !== 1 ? T.good : T.muted} /></g>))}
    <g transform={`translate(${-w / 2 + 62} ${-h + 50})`}><Gear r={22} speed={on * 80} /></g>
    <g transform={`translate(${-w / 2 + 104} ${-h + 46})`}><Gear r={14} teeth={7} speed={-on * 120} color={T.data} /></g>
    <text x={w / 2 - 26} y={-h + 58} textAnchor="end" fontFamily={EN} fontWeight={800} fontSize={30} fill={T.text}>{label}</text>
  </g>
);

/* ───────── ধারণার বস্তু ───────── */
/** দাঁড়িপাল্লা: অরিজিন = নিচের মাঝ; tilt ডিগ্রি */
export const Scale: React.FC<{ tilt?: number; h?: number; color?: string }> = ({ tilt = 0, h = 220, color = T.data }) => {
  const arm = h * 0.75;
  const rad = (tilt * Math.PI) / 180;
  const pan = (sgn: number) => { const x = sgn * arm * Math.cos(rad), y = -h + sgn * arm * Math.sin(rad); return (
    <g transform={`translate(${x} ${y})`}><line x1={0} y1={0} x2={-34} y2={70} stroke={T.muted} strokeWidth={3} /><line x1={0} y1={0} x2={34} y2={70} stroke={T.muted} strokeWidth={3} /><path d="M -50 70 Q 0 104 50 70 Z" fill={color} {...S(3)} /></g>); };
  return (
    <g>
      <path d={`M -60 0 H 60 L 40 -18 H -40 Z`} fill={T.surfaceHi} {...S(4)} />
      <rect x={-8} y={-h} width={16} height={h - 16} fill={T.surfaceHi} {...S(3)} />
      <g transform={`translate(0 ${-h}) rotate(${tilt})`}><rect x={-arm} y={-6} width={arm * 2} height={12} rx={6} fill={T.text} {...S(3)} /></g>
      <circle cy={-h} r={12} fill={T.accent} {...S(3)} />
      {pan(-1)}{pan(1)}
    </g>
  );
};
/** খোলা বই: অরিজিন = নিচের মাঝ */
export const Book: React.FC<{ w?: number; closed?: boolean; color?: string }> = ({ w = 220, closed, color = T.flow }) => closed ? (
  <g><rect x={-w * 0.32} y={-w * 0.8} width={w * 0.64} height={w * 0.8} rx={10} fill={color} {...S(4)} /><rect x={-w * 0.32 + 14} y={-w * 0.8} width={10} height={w * 0.8} fill={alpha(T.line, 0.3)} /></g>
) : (
  <g>
    <path d={`M 0 -10 Q ${-w * 0.25} ${-w * 0.08} ${-w / 2} -16 V ${-w * 0.56} Q ${-w * 0.25} ${-w * 0.64} 0 ${-w * 0.54} Z`} fill={T.paper} {...S(4)} />
    <path d={`M 0 -10 Q ${w * 0.25} ${-w * 0.08} ${w / 2} -16 V ${-w * 0.56} Q ${w * 0.25} ${-w * 0.64} 0 ${-w * 0.54} Z`} fill={T.paper} {...S(4)} />
    {[0, 1, 2, 3].map((i) => (<g key={i}><line x1={-w * 0.4} y1={-w * 0.44 + i * 22} x2={-w * 0.1} y2={-w * 0.46 + i * 22} stroke={T.paperLine} strokeWidth={3} /><line x1={w * 0.1} y1={-w * 0.46 + i * 22} x2={w * 0.4} y2={-w * 0.44 + i * 22} stroke={T.paperLine} strokeWidth={3} /></g>))}
  </g>
);
/** তালা: অরিজিন = কেন্দ্র; open ০..১ */
export const Lock: React.FC<{ s?: number; open?: number; color?: string }> = ({ s = 90, open = 0, color = T.accent }) => (
  <g>
    <path d={`M ${-s * 0.3} ${-s * 0.1} V ${-s * 0.42} A ${s * 0.3} ${s * 0.3} 0 0 1 ${s * 0.3} ${-s * 0.42} V ${-s * 0.1 - open * s * 0.25}`} transform={`translate(0 ${-open * s * 0.22})`} stroke={T.muted} strokeWidth={s * 0.11} fill="none" strokeLinecap="round" />
    <rect x={-s * 0.45} y={-s * 0.12} width={s * 0.9} height={s * 0.7} rx={s * 0.12} fill={color} {...S(4)} />
    <circle cy={s * 0.2} r={s * 0.08} fill={T.line} />
  </g>
);
/** ভাবনা-বাবল: অরিজিন = লেজের ডগা */
export const Bubble: React.FC<{ w?: number; h?: number; children?: React.ReactNode; tone?: string }> = ({ w = 160, h = 110, children, tone = T.surfaceHi }) => (
  <g>
    <circle cx={10} cy={-14} r={7} fill={tone} {...S(3)} />
    <circle cx={24} cy={-36} r={11} fill={tone} {...S(3)} />
    <rect x={0} y={-50 - h} width={w} height={h} rx={h / 2.4} fill={tone} {...S(4)} />
    <g transform={`translate(${w / 2} ${-50 - h / 2})`}>{children}</g>
  </g>
);
/** ম্যাগনিফায়ার: অরিজিন = লেন্সের কেন্দ্র */
export const Magnifier: React.FC<{ r?: number; color?: string }> = ({ r = 70, color = T.data }) => (
  <g>
    <line x1={r * 0.72} y1={r * 0.72} x2={r * 1.55} y2={r * 1.55} stroke={T.wood} strokeWidth={r * 0.26} strokeLinecap="round" />
    <circle r={r} fill={alpha(color, 0.1)} stroke={color} strokeWidth={8} />
    <path d={`M ${-r * 0.55} ${-r * 0.2} A ${r * 0.6} ${r * 0.6} 0 0 1 ${-r * 0.15} ${-r * 0.58}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
/** ক্যামেরা-ফ্ল্যাশ */
export const Flash: React.FC<{ p: number; r?: number }> = ({ p, r = 160 }) => (p <= 0 || p >= 1 ? null : <circle r={r * (0.4 + p)} fill="#fff" opacity={0.75 * (1 - p)} />);
/** ভূমি-রেখা */
export const Ground: React.FC<{ y: number; w: number; x?: number }> = ({ y, w, x = 0 }) => (
  <g>
    <defs><linearGradient id={`gfade${y}`} x1="0" x2="1"><stop offset="0" stopColor={T.muted} stopOpacity={0} /><stop offset="0.15" stopColor={T.muted} stopOpacity={0.55} /><stop offset="0.85" stopColor={T.muted} stopOpacity={0.55} /><stop offset="1" stopColor={T.muted} stopOpacity={0} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={3} fill={`url(#gfade${y})`} />
    <rect x={x} y={y + 3} width={w} height={60} fill={alpha(T.surface, 0.35)} />
  </g>
);
