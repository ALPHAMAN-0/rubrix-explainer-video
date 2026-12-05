import React from "react";
import { interpolate } from "remotion";
import { theme as T } from "../theme";
import { L } from "../layout";
import { BN } from "../fonts";
import { WORDS, Word } from "../motion";
import { useT } from "./ui";

const seg = new Intl.Segmenter("bn", { granularity: "grapheme" });
const glen = (s: string) => [...seg.segment(s)].length;
type Chunk = { words: Word[]; start: number; end: number };
function chunkWords(words: Word[], maxWords = 3, maxChars = 24, gap = 0.45): Chunk[] {
  const chunks: Word[][] = []; let cur: Word[] = [];
  const flush = () => { if (cur.length) { chunks.push(cur); cur = []; } };
  for (const w of words) {
    const chars = glen([...cur, w].map((x) => x.w).join(" "));
    if (cur.length && (cur.length >= maxWords || chars > maxChars)) flush();
    if (cur.length && w.s - cur[cur.length - 1].e > gap) flush();
    cur.push(w);
    if (/[।,?!;:—]$/.test(w.w)) flush();
  }
  flush();
  return chunks.map((c) => ({ words: c, start: c[0].s, end: c[c.length - 1].e }));
}
const CHUNKS = chunkWords(WORDS);
function captionState(t: number, hold = 0.35) {
  for (let i = 0; i < CHUNKS.length; i++) {
    const c = CHUNKS[i], next = CHUNKS[i + 1];
    const until = next ? Math.min(next.start, c.end + hold) : c.end + hold;
    if (t >= c.start - 0.02 && t < until) {
      let active = -1;
      c.words.forEach((w, k) => { if (t >= w.s) active = k; });
      return { chunk: c, active };
    }
  }
  return null;
}

/** ক্যাপশন: একই জায়গায় (কেন্দ্র y ৯৪০), শব্দে-শব্দে হাইলাইট */
export const Caption: React.FC = () => {
  const { t } = useT();
  const st = captionState(t);
  if (!st) return null;
  const enter = interpolate(t - st.chunk.start, [0, 0.12], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: L.caption.y, transform: `translateY(-50%) translateY(${(1 - enter) * 8}px)`, display: "flex", justifyContent: "center", opacity: enter }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: L.caption.pillH, boxSizing: "border-box", maxWidth: 1200, padding: "0 16px", borderRadius: 28, background: T.surfaceHi, border: `1.5px solid ${T.border}`, fontFamily: BN, fontWeight: 700, fontSize: L.caption.font, lineHeight: 1.1, boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
        {st.chunk.words.map((w, k) => {
          const on = k === st.active, done = k < st.active;
          return (
            <span key={k} style={{ height: L.caption.block, display: "flex", alignItems: "center", padding: "0 14px", paddingTop: 6, borderRadius: 14, background: on ? T.accent : "transparent", color: on ? T.onAccent : done ? T.text : T.muted, opacity: on || done ? 1 : 0.5, whiteSpace: "nowrap" }}>
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
