// রঙ ভূমিকা-ভিত্তিক। ব্যবহারকারীর বাছাই: Navy + Amber (bg #0E1628, হাইলাইট #F5B53D)
export const theme = {
  bg: "#0E1628",
  surface: "#18233A",
  surfaceHi: "#223050",
  border: "rgba(241,244,250,0.11)",
  text: "#F1F4FA",
  muted: "#8B96AD",
  accent: "#F5B53D",
  onAccent: "#0E1628",
  data: "#5AC8FA",
  flow: "#4A8BF5",
  good: "#34B36A",
  warn: "#F2803A",
  bad: "#EF5350",
  indicator: "rgba(242,128,58,0.45)",
  // আঁকার উপকরণ (থিম-সঙ্গত নিরপেক্ষ রং)
  paper: "#EEF1F6",
  paperLine: "#B9C6DD",
  ink: "#2B3A63",
  line: "#0A1020",
  skin: "#D9A07A",
  skin2: "#B97D57",
  hair: "#1E1826",
  saree: "#B9507A",
  sareeTrim: "#F5B53D",
  uniform: "#E6ECF5",
  pants: "#2C3E66",
  wood: "#7A5638",
  woodDark: "#5A3E28",
  asphalt: "#141D31",
  night: "#0A1122",
} as const;
export type Theme = typeof theme;
export const alpha = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
