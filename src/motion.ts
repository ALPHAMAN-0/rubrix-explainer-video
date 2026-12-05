import { Easing, spring, interpolate } from "remotion";
import timing from "./timing.json";
import { FPS } from "./config";

export const SPRING = {
  pop: { damping: 12, stiffness: 165, mass: 0.8 },
  soft: { damping: 20, stiffness: 120, mass: 1.0 },
  snap: { damping: 14, stiffness: 260, mass: 0.6 },
};
export const SMOOTH = Easing.bezier(0.22, 1, 0.36, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export type Word = { w: string; s: number; e: number; cue: number };
export const WORDS: Word[] = (timing as { words: Word[] }).words;

/** ভয়েসের শব্দের সময় (সেকেন্ড)। after = এই সময়ের পরের প্রথম মিল; lead = আগে-আনা (ডিফল্ট ০.০৮s) */
export function cue(sub: string, after = 0, lead = 0.08): number {
  const w = WORDS.find((x) => x.s >= after - 0.01 && x.w.includes(sub));
  if (!w) throw new Error(`cue not found: ${sub} after ${after}`);
  return Math.max(0, w.s - lead);
}
export const cueEnd = (sub: string, after = 0) => {
  const w = WORDS.find((x) => x.s >= after - 0.01 && x.w.includes(sub));
  if (!w) throw new Error(`cue not found: ${sub}`);
  return w.e;
};

/** স্প্রিং ০→১, at সেকেন্ডে শুরু */
export const sp = (frame: number, at: number, cfg = SPRING.pop) =>
  spring({ frame: frame - Math.round(at * FPS), fps: FPS, config: cfg });
/** মসৃণ ০→১ */
export const ease = (t: number, at: number, dur: number, e = SMOOTH) =>
  interpolate(t, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
/** ঢোকা ও বেরোনো একসাথে: at-এ ঢোকে, out-এ মিলায় */
export const inOut = (t: number, at: number, out: number, dIn = 0.35, dOut = 0.25) =>
  Math.min(ease(t, at, dIn), 1 - ease(t, out, dOut));
/** নির্ণায়ক হ্যাশ (০..১) */
export const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const toBn = (n: number | string) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
export const countAt = (t: number, at: number, dur: number, from: number, to: number) => {
  const p = clamp01((t - at) / dur);
  return Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
};
