import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFonts } from "./fonts";
import { Background, TabBar, useT } from "./components/ui";
import { Caption } from "./components/Caption";
import { ease } from "./motion";
import { ScenesA } from "./scenes/partA";
import { ScenesB } from "./scenes/partB";
import { ScenesC } from "./scenes/partC";

loadFonts();

/** রাতের দৃশ্যে ব্যাকগ্রাউন্ড গাঢ় হয় */
const nightAt = (t: number) => Math.max(
  Math.min(ease(t, 24.6, 0.6), 1 - ease(t, 31.5, 0.6)),
  Math.min(ease(t, 134.5, 0.6), 1 - ease(t, 138.2, 0.6))
);

export const Video: React.FC = () => {
  const { t } = useT();
  return (
    <AbsoluteFill>
      <Background night={nightAt(t) * 0.85} />
      <ScenesA />
      <ScenesB />
      <ScenesC />
      <TabBar
        from={59.9} to={122.4}
        tabs={["১ · প্রস্তুতি", "২ · আপলোড", "৩ · পরিষ্কার", "৪ · পড়া", "৫ · মূল্যায়ন", "৬ · অনুমোদন"]}
        times={[60.0, 64.2, 70.8, 74.7, 85.8, 110.4]}
      />
      <Caption />
      <Audio src={staticFile("voice.mp3")} />
    </AbsoluteFill>
  );
};
