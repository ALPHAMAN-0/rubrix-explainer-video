import { RATIO } from "./config";
export const RATIOS = {
  "9:16": { w: 1080, h: 1920, margin: 70, tab: { y: 150, h: 62 }, label: { y: 262 }, stage: { top: 280, bottom: 1300 }, caption: { y: 1398, font: 62, pillH: 115, block: 80 }, reserveFrom: 1500, k: 1, glowR: 700 },
  "16:9": { w: 1920, h: 1080, margin: 100, tab: { y: 44, h: 56 }, label: { y: 128 }, stage: { top: 160, bottom: 850 }, caption: { y: 940, font: 54, pillH: 100, block: 70 }, reserveFrom: 1000, k: 0.7, glowR: 850 },
} as const;
export type Layout = (typeof RATIOS)[keyof typeof RATIOS];
export const L: Layout = RATIOS[RATIO];
export const px = (n: number) => Math.round(n * L.k);
