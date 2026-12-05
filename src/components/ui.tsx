import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme as T, alpha } from "../theme";
import { L, px } from "../layout";
import { FPS } from "../config";
import { BN, EN } from "../fonts";
import { SPRING, sp, ease, clamp01, WORDS, INOUT } from "../motion";
import { getLength, getPointAtLength } from "@remotion/paths";

export const useT = () => { const f = useCurrentFrame(); return { f, t: f / FPS }; };

/** ব্যাকগ্রাউন্ড: পুরো ফ্রেম, ডট-গ্রিড, কেন্দ্র-গ্লো (ধীরে শ্বাস নেয়) */
export const Background: React.FC<{ night?: number }> = ({ night = 0 }) => {
  const { t } = useT();
  const g = 0.11 + Math.sin(t * 0.8) * 0.025;
  return (
    <AbsoluteFill style={{ background: T.bg }}>
      <AbsoluteFill style={{ background: T.night, opacity: night }} />
      <svg width={L.w} height={L.h} style={{ position: "absolute" }}>
        <defs>
          <pattern id="dots" width={48} height={48} patternUnits="userSpaceOnUse" patternTransform={`translate(${(t * 6) % 48} 0)`}>
            <circle cx={24} cy={24} r={1.6} fill={alpha(T.text, 0.09)} />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor={T.data} stopOpacity={g} />
            <stop offset="100%" stopColor={T.data} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={L.w} height={L.h} fill="url(#dots)" />
        <ellipse cx={L.w / 2} cy={(L.stage.top + L.stage.bottom) / 2} rx={L.glowR} ry={L.glowR * 0.62} fill="url(#glow)" />
      </svg>
    </AbsoluteFill>
  );
};

/** সিন-র‍্যাপার: from–to সেকেন্ডে দৃশ্যমান; ক্রসফেড+ব্লার প্রবেশ ০.৫s, প্রস্থান ০.৩৫s */
export const Scene: React.FC<{ from: number; to: number; children: React.ReactNode; first?: boolean }> = ({ from, to, children, first }) => {
  const { t } = useT();
  if (t < from - 0.05 || t > to + 0.45) return null;
  const a = first ? 1 : ease(t, from, 0.5);
  const b = 1 - ease(t, to, 0.4);
  const o = Math.min(a, b);
  const blur = (1 - o) * 10;
  return <AbsoluteFill style={{ opacity: o, filter: blur > 0.3 ? `blur(${blur}px)` : undefined }}>{children}</AbsoluteFill>;
};

/** পুরো ক্যানভাসের SVG স্তর */
export const Stage: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={L.w} height={L.h} viewBox={`0 0 ${L.w} ${L.h}`} style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>{children}</svg>
);

/** HTML-এ পপ-ইন (মাঝ-কেন্দ্রিক) */
export const Pop: React.FC<{ at: number; x: number; y: number; out?: number; children: React.ReactNode; cfg?: typeof SPRING.pop; dy?: number; style?: React.CSSProperties }> =
  ({ at, x, y, out = 1e9, children, cfg = SPRING.pop, dy = 28, style }) => {
    const { f, t } = useT();
    const p = sp(f, at, cfg);
    const o = Math.min(clamp01(p * 1.4), 1 - ease(t, out, 0.25));
    if (o <= 0.001) return null;
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - p) * dy}px) scale(${0.9 + 0.1 * p})`, opacity: o, filter: p < 0.9 ? `blur(${(1 - p) * 6}px)` : undefined, ...style }}>
        {children}
      </div>
    );
  };

type Tone = "accent" | "data" | "good" | "bad" | "warn" | "muted" | "text";
const toneColor = (tone: Tone) => (tone === "muted" ? T.muted : tone === "text" ? T.text : (T as any)[tone]);

/** চিপ/পিল */
export const Chip: React.FC<{ children: React.ReactNode; tone?: Tone; size?: number; en?: boolean; fill?: boolean; glow?: boolean; icon?: React.ReactNode }> =
  ({ children, tone = "data", size = 26, en, fill, glow = true, icon }) => {
    const c = toneColor(tone);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap", padding: `${size * 0.32}px ${size * 0.75}px`, borderRadius: 999, border: `2px solid ${c}`, background: fill ? c : alpha(T.bg, 0.82), color: fill ? T.onAccent : c, fontFamily: en ? EN : BN, fontWeight: 700, fontSize: size, lineHeight: 1.15, boxShadow: glow ? `0 0 18px ${alpha(c, 0.35)}` : undefined }}>
        {icon}{children}
      </div>
    );
  };

/** কার্ড */
export const Card: React.FC<{ w?: number; h?: number; tone?: Tone; children: React.ReactNode; pad?: number; style?: React.CSSProperties }> =
  ({ w, h, tone, children, pad = 22, style }) => (
    <div style={{ width: w, height: h, padding: pad, borderRadius: 22, background: T.surface, border: `2px solid ${tone ? toneColor(tone) : T.border}`, boxShadow: tone ? `0 0 26px ${alpha(toneColor(tone), 0.28)}` : `0 10px 30px rgba(0,0,0,0.25)`, color: T.text, fontFamily: BN, fontWeight: 600, boxSizing: "border-box", ...style }}>
      {children}
    </div>
  );

/** স্ট্যাম্প */
export const Stamp: React.FC<{ at: number; x: number; y: number; tone?: Tone; children: React.ReactNode; out?: number; size?: number }> = ({ at, x, y, tone = "bad", children, out = 1e9, size = 40 }) => {
  const { f, t } = useT();
  const p = sp(f, at, SPRING.pop);
  if (t < at) return null;
  const c = toneColor(tone);
  const o = Math.min(clamp01(p * 2), 1 - ease(t, out, 0.25));
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: o, transform: `translate(-50%,-50%) scale(${1.5 - 0.5 * p}) rotate(${-6 + 3 * p}deg)`, padding: "8px 22px", border: `4px solid ${c}`, borderRadius: 12, color: c, fontFamily: BN, fontWeight: 700, fontSize: size, whiteSpace: "nowrap", boxShadow: `0 0 22px ${alpha(c, 0.4)}`, background: alpha(T.bg, 0.6) }}>
      {children}
    </div>
  );
};

/** SVG: আঁকা হওয়া ✓ বা ✕ */
export const Mark: React.FC<{ at: number; x: number; y: number; s?: number; kind: "check" | "cross"; out?: number }> = ({ at, x, y, s = 60, kind, out = 1e9 }) => {
  const { f, t } = useT();
  const d = ease(t, at, 0.25, INOUT);
  const p = sp(f, at + 0.15, SPRING.pop);
  const o = 1 - ease(t, out, 0.25);
  if (t < at) return null;
  const c = kind === "check" ? T.good : T.bad;
  const path = kind === "check" ? `M ${-s * 0.42} 0 L ${-s * 0.1} ${s * 0.32} L ${s * 0.45} ${-s * 0.36}` : `M ${-s * 0.38} ${-s * 0.38} L ${s * 0.38} ${s * 0.38} M ${s * 0.38} ${-s * 0.38} L ${-s * 0.38} ${s * 0.38}`;
  const len = s * 2.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * p})`} opacity={o}>
      <circle r={s * 0.72} fill={alpha(c, 0.14)} stroke={c} strokeWidth={4} opacity={clamp01(p)} />
      <path d={path} stroke={c} strokeWidth={Math.max(7, s * 0.13)} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - d)} />
    </g>
  );
};

/** SVG: রিং-পালস (লুপ বা একবার) */
export const Ring: React.FC<{ x: number; y: number; r?: number; color?: string; at?: number; loop?: boolean; period?: number }> = ({ x, y, r = 30, color = T.data, at = 0, loop = true, period = 1.2 }) => {
  const { t } = useT();
  if (t < at) return null;
  const ph = loop ? ((t - at) % period) / period : clamp01((t - at) / 0.6);
  return <circle cx={x} cy={y} r={r * (1 + 1.2 * ph)} fill="none" stroke={color} strokeWidth={3} opacity={0.6 * (1 - ph)} />;
};

/** SVG: আঁকা-হওয়া রেখা (ড্যাশ ঐচ্ছিক) + মাথায় ডট */
export const Beam: React.FC<{ d: string; len: number; at: number; dur?: number; color?: string; w?: number; dash?: boolean; dot?: boolean; out?: number; head?: [number, number] }> =
  ({ d, len: _len, at, dur = 0.8, color = T.data, w = 4, dash = true, dot = true, out = 1e9 }) => {
    const { t } = useT();
    const len = getLength(d);
    const p = ease(t, at, dur, INOUT);
    if (p <= 0) return null;
    const o = 1 - ease(t, out, 0.25);
    return (
      <g opacity={o}>
        <mask id={`m${Math.round(at * 100)}${len}`}>
          <path d={d} stroke="#fff" strokeWidth={w + 8} fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
        </mask>
        <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={dash ? "16 11" : undefined} strokeDashoffset={dash ? -t * 40 : undefined} mask={`url(#m${Math.round(at * 100)}${len})`} />
        {dot && p < 1 && <PathDot d={d} len={len} p={p} color={color} />}
      </g>
    );
  };
const PathDot: React.FC<{ d: string; len: number; p: number; color: string }> = ({ d, len, p, color }) => {
  const pt = getPointAtLength(d, Math.min(len * p, len - 0.01));
  if (!pt) return null;
  return (<g><circle cx={pt.x} cy={pt.y} r={16} fill={alpha(color, 0.3)} /><circle cx={pt.x} cy={pt.y} r={8} fill={color} /></g>);
};

/** পথ বেয়ে ভাসমান ডট (ডেটা-প্রবাহ) */
export const FlowDots: React.FC<{ d: string; n?: number; speed?: number; color?: string; at?: number; out?: number; r?: number }> = ({ d, n = 6, speed = 260, color = T.data, at = 0, out = 1e9, r = 7 }) => {
  const { t } = useT();
  if (t < at) return null;
  const len = getLength(d);
  const o = Math.min(ease(t, at, 0.4), 1 - ease(t, out, 0.25));
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, i) => {
        const s = (((i / n) * len + (t - at) * speed) % len + len) % len;
        const pt = getPointAtLength(d, Math.min(s, len - 0.01));
        if (!pt) return null;
        const fade = Math.min(1, s / 60, (len - s) / 60);
        return <g key={i} opacity={fade}><circle cx={pt.x} cy={pt.y} r={r * 2} fill={alpha(color, 0.25)} /><circle cx={pt.x} cy={pt.y} r={r} fill={color} /></g>;
      })}
    </g>
  );
};

/** ধাপ-লেবেল (বাঁ-ওপরে) */
export const StepLabel: React.FC<{ at: number; out: number; text: string }> = ({ at, out, text }) => {
  const { t } = useT();
  const o = Math.min(ease(t, at, 0.3), 1 - ease(t, out, 0.25));
  return (
    <div style={{ position: "absolute", left: L.margin, top: L.label.y - 16, display: "flex", alignItems: "center", gap: 12, opacity: o }}>
      <div style={{ width: 30, height: 3, background: T.accent, borderRadius: 2 }} />
      <div style={{ fontFamily: BN, fontWeight: 600, fontSize: 24, color: T.muted }}>{text}</div>
    </div>
  );
};

/** ধাপ-ট্যাব বার */
export const TabBar: React.FC<{ tabs: string[]; times: number[]; from: number; to: number }> = ({ tabs, times, from, to }) => {
  const { t } = useT();
  const o = Math.min(ease(t, from, 0.4), 1 - ease(t, to, 0.3));
  if (o <= 0) return null;
  let active = -1;
  times.forEach((x, i) => { if (t >= x) active = i; });
  return (
    <div style={{ position: "absolute", top: L.tab.y, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 12, opacity: o, transform: `translateY(${(1 - o) * -16}px)` }}>
      {tabs.map((label, i) => {
        const on = i === active, done = i < active;
        const k = on ? ease(t, times[i], 0.35) : 0;
        return (
          <div key={i} style={{ height: L.tab.h, padding: "0 24px", display: "flex", alignItems: "center", gap: 8, borderRadius: 999, fontFamily: BN, fontWeight: 700, fontSize: 24, whiteSpace: "nowrap",
            background: on ? T.accent : T.surfaceHi, color: on ? T.onAccent : done ? T.text : T.muted, border: `1.5px solid ${on ? T.accent : T.border}`,
            boxShadow: on ? `0 0 ${18 * k}px ${alpha(T.accent, 0.55)}` : undefined, transform: `scale(${on ? 1 + 0.04 * Math.sin(k * Math.PI) : 1})` }}>
            {done && <span style={{ width: 9, height: 9, borderRadius: 9, background: T.good }} />}
            {label}
          </div>
        );
      })}
    </div>
  );
};

/** ফোকাস-ঝাপসা (বড় কার্ড এলে পেছনের মঞ্চ) */
export const focusDim = (t: number, at: number, out = 1e9) => {
  const k = Math.min(ease(t, at, 0.3), 1 - ease(t, out, 0.3));
  return { opacity: 1 - 0.62 * k, filter: k > 0.02 ? `blur(${6 * k}px)` : undefined } as React.CSSProperties;
};

export { WORDS };

/** SVG-গ্রুপ পপ-ইন: x,y-তে বসে; নিচ থেকে dy উঠে; out-এ মিলায়; idle = ধীর দুলুনি */
export const G: React.FC<{ at?: number; out?: number; x?: number; y?: number; s?: number; dy?: number; cfg?: typeof SPRING.pop; idle?: number; rot?: number; children: React.ReactNode; opacity?: number }> =
  ({ at = -10, out = 1e9, x = 0, y = 0, s = 1, dy = 70, cfg = SPRING.pop, idle = 0, rot = 0, children, opacity = 1 }) => {
    const { f, t } = useT();
    const p = sp(f, at, cfg);
    const o = Math.min(clamp01(p * 1.6), 1 - ease(t, out, 0.28)) * opacity;
    if (o <= 0.001) return null;
    const bob = idle ? Math.sin((t + x * 0.003) * 2.2) * idle : 0;
    return (
      <g transform={`translate(${x} ${y + (1 - p) * dy + bob + ease(t, out, 0.28) * 20}) rotate(${rot}) scale(${s * (0.9 + 0.1 * p)})`} opacity={o}>{children}</g>
    );
  };
/** দুই মানের মাঝে মসৃণ গতি (সময়-ভিত্তিক) */
export const lerp = (t: number, at: number, dur: number, a: number, b: number, e = SMOOTH_E) => a + (b - a) * ease(t, at, dur, e);
import { SMOOTH as SMOOTH_E } from "../motion";
/** SVG লেখা */
export const Txt: React.FC<{ x: number; y: number; size?: number; color?: string; en?: boolean; anchor?: "start" | "middle" | "end"; weight?: number; children: React.ReactNode; opacity?: number }> =
  ({ x, y, size = 26, color = T.text, en, anchor = "middle", weight = 700, children, opacity = 1 }) => (
    <text x={x} y={y} textAnchor={anchor} fontFamily={en ? EN : BN} fontWeight={weight} fontSize={size} fill={color} opacity={opacity}>{children}</text>
  );
