import { continueRender, delayRender, staticFile } from "remotion";
export const BN = "'Hind Siliguri', 'Plus Jakarta Sans', sans-serif";
export const EN = "'Plus Jakarta Sans', 'Hind Siliguri', sans-serif";
const faces: [string, string, string, string?][] = [
  ["Hind Siliguri", "fonts/hind-siliguri-bengali-600-normal.woff2", "600", "U+0951-0952,U+0964-0965,U+0980-09FE,U+1CD0,U+1CD2,U+1CD5-1CD6,U+1CD8,U+1CE1,U+1CEA,U+1CED,U+1CF2,U+1CF5-1CF7,U+200C-200D,U+20B9,U+25CC,U+A8F1"],
  ["Hind Siliguri", "fonts/hind-siliguri-bengali-700-normal.woff2", "700", "U+0951-0952,U+0964-0965,U+0980-09FE,U+1CD0,U+1CD2,U+1CD5-1CD6,U+1CD8,U+1CE1,U+1CEA,U+1CED,U+1CF2,U+1CF5-1CF7,U+200C-200D,U+20B9,U+25CC,U+A8F1"],
  ["Hind Siliguri", "fonts/hind-siliguri-latin-600-normal.woff2", "600", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD"],
  ["Hind Siliguri", "fonts/hind-siliguri-latin-700-normal.woff2", "700", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD"],
  ["Plus Jakarta Sans", "fonts/plus-jakarta-sans-latin-600-normal.woff2", "600"],
  ["Plus Jakarta Sans", "fonts/plus-jakarta-sans-latin-700-normal.woff2", "700"],
  ["Plus Jakarta Sans", "fonts/plus-jakarta-sans-latin-800-normal.woff2", "800"],
];
let started = false;
export const loadFonts = () => {
  if (started || typeof document === "undefined") return;
  started = true;
  const h = delayRender("fonts");
  Promise.all(
    faces.map(([fam, file, weight, range]) => {
      const ff = new FontFace(fam, `url(${staticFile(file)}) format('woff2')`, { weight, ...(range ? { unicodeRange: range } : {}) });
      return ff.load().then((f) => { (document.fonts as any).add(f); });
    })
  ).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
};
