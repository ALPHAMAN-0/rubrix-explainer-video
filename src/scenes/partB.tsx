// সিন ৭–১৩: বড় ছবি, Rubrix পরিচয়, পাইপলাইন (প্রস্তুতি → আপলোড → OpenCV → TrOCR → অস্পষ্ট শব্দ → embedding+LLM → নিউটন-উদাহরণ)
import React from "react";
import { theme as T, alpha } from "../theme";
import { BN, EN } from "../fonts";
import { Scene, Stage, Pop, Chip, Card, Stamp, Mark, Ring, Beam, FlowDots, G, Txt, useT, lerp, focusDim } from "../components/ui";
import { Person, Bust, Khata, Hourglass, Scale, Book, Desk, Laptop, Phone, Scanner, Engine, Flash, Magnifier, Ground, ShadeDefs, Gear } from "../art/kit";
import { cue, ease, sp, clamp01, toBn, hash, INOUT, SPRING } from "../motion";

const GY = 800;

/* S07 47.0–55.7: হাজারো শিক্ষক, লাখো শিক্ষার্থী; সময় যায়, নম্বর মেলে না, শেখা হয় না */
const S07: React.FC = () => {
  const { t } = useT();
  const tBD = cue("বাংলাদেশের"), tProb = cue("সময়", 51.4);
  const zoom = lerp(t, tBD, 1.2, 1, 0.42, INOUT);
  const crowdIn = ease(t, tBD + 0.2, 0.6);
  const N = 42;
  return (
    <Scene from={47.0} to={55.7}>
      <Stage>
        <Ground y={GY} w={1920} />
        <g style={focusDim(t, tProb - 0.1)}>
          {/* ভিড়: শিক্ষক (শাড়ি) ও শিক্ষার্থী (ইউনিফর্ম) */}
          {t > tBD && Array.from({ length: N }).map((_, i) => {
            const row = Math.floor(i / 14), c = i % 14;
            const x = 150 + c * 125 + (row % 2) * 60 + (hash(i) - 0.5) * 30;
            const y = 500 + row * 120;
            if (Math.abs(x - 960) < 160 && row === 2) return null;
            const teacher = hash(i * 7.7) < 0.3;
            const at = tBD + 0.25 + hash(i * 2.1) * 1.6 + (teacher ? 0 : 0.6);
            return <G key={i} at={at} x={x} y={y} s={0.85 - row * 0.04} dy={30} cfg={SPRING.snap} opacity={0.55 + row * 0.2}><Bust color={teacher ? T.saree : T.uniform} skin={teacher ? T.skin : T.skin2} bun={teacher} /></G>;
          })}
          {/* রাহেলা ও তানভীর → জুম-আউট */}
          <g transform={`translate(960 ${GY}) scale(${zoom})`}>
            <G at={47.1} x={-170} y={0} s={1.4} idle={2}><Person kind="teacher" pose="stand" /></G>
            <G at={47.25} x={170} y={0} s={1.4} idle={2}><Person kind="student" pose="stand" /></G>
          </g>
        </g>
        {/* তিন সমস্যা */}
        {[{ x: 480, at: tProb }, { x: 960, at: cue("নম্বর", 52.7) }, { x: 1440, at: cue("শেখা", 54.5) }].map((p, i) => (
          <G key={i} at={p.at} x={p.x} y={GY - 40} cfg={SPRING.pop}>
            <circle cx={0} cy={-170} r={170} fill={alpha(T.bad, 0.08)} />
            {i === 0 && <g transform="scale(1.5)"><Hourglass p={ease(t, p.at, 3.5)} h={170} /></g>}
            {i === 1 && <Scale tilt={14 + Math.sin(t * 3) * 3} h={250} color={T.bad} />}
            {i === 2 && <g transform="translate(0 -20)"><Book w={260} closed color={T.muted} /></g>}
          </G>
        ))}
        <Mark at={cue("না।", 55)} x={1530} y={460} s={60} kind="cross" />
      </Stage>
      <Pop at={tBD + 0.1} x={960} y={250} out={tProb}><Chip tone="accent" size={34}>বাংলাদেশ</Chip></Pop>
      <Pop at={cue("শিক্ষক", 49.5)} x={640} y={330} out={tProb}><Chip tone="text" size={28}>হাজারো শিক্ষক</Chip></Pop>
      <Pop at={cue("লাখো")} x={1280} y={330} out={tProb}><Chip tone="data" size={28}>লাখো শিক্ষার্থী</Chip></Pop>
      <Pop at={tProb + 0.2} x={480} y={830 - 40}><Chip tone="bad" size={26}>সময় যায়</Chip></Pop>
      <Pop at={cue("নম্বর", 52.7) + 0.2} x={960} y={830 - 40}><Chip tone="bad" size={26}>নম্বর মেলে না</Chip></Pop>
      <Pop at={cue("শেখা", 54.5) + 0.2} x={1440} y={830 - 40}><Chip tone="bad" size={26}>শেখা হয় না</Chip></Pop>
    </Scene>
  );
};

/* S08 55.7–59.9: সমাধান — Rubrix Smart Script Grader */
const S08: React.FC = () => {
  const { t } = useT();
  const tR = cue("Rubrix", 57), tS = cue("Smart");
  return (
    <Scene from={55.7} to={59.9}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={cue("সমাধান")} x={960} y={GY} s={0.92} cfg={SPRING.soft}>
          <Laptop w={620}>
            <g transform="translate(110 40)"><Khata w={170} h={220} lines={5} seed={41} /></g>
            <g transform="translate(240 30)"><rect width={300} height={46} rx={10} fill={alpha(T.good, 0.2)} /><rect x={14} y={16} width={170} height={14} rx={7} fill={T.good} /></g>
            <g transform="translate(240 96)"><rect width={300} height={46} rx={10} fill={alpha(T.good, 0.2)} /><rect x={14} y={16} width={210} height={14} rx={7} fill={T.good} /></g>
            <g transform="translate(240 162)"><rect width={300} height={46} rx={10} fill={alpha(T.warn, 0.2)} /><rect x={14} y={16} width={120} height={14} rx={7} fill={T.warn} /></g>
            <g transform="translate(420 290)"><Gear r={26} speed={60} /></g>
          </Laptop>
        </G>
        <Ring x={960} y={GY - 200} r={150} color={T.accent} at={tR} />
        <Mark at={tS + 0.2} x={1300} y={420} s={70} kind="check" />
      </Stage>
      <Pop at={tR} x={960} y={205} cfg={SPRING.pop}>
        <div style={{ fontFamily: EN, fontWeight: 800, fontSize: 92, color: T.accent, textShadow: `0 0 30px ${alpha(T.accent, 0.45)}`, lineHeight: 1 }}>Rubrix</div>
      </Pop>
      <Pop at={tS} x={960} y={300}><Chip tone="text" size={34} en>Smart Script Grader</Chip></Pop>
    </Scene>
  );
};

/* S09 59.9–70.7: শিক্ষক প্রশ্ন/মডেল উত্তর/rubric ঠিক করেন; ফোনে ছবি বা স্ক্যান PDF আপলোড; Rubrix কাজ শুরু */
const S09: React.FC = () => {
  const { t } = useT();
  const tUp = cue("পরীক্ষার", 64);
  const tSet = cue("ঠিক", 62.8);
  const cards = [
    { label: "প্রশ্ন", at: cue("প্রশ্ন,") },
    { label: "মডেল উত্তর", at: cue("মডেল") },
    { label: "Marking Rubric", at: cue("marking"), en: true },
  ];
  const suck = ease(t, tSet + 0.3, 0.8, INOUT);
  const tCam = cue("ক্যামেরায়"), tScan = cue("স্ক্যান"), tUpl = cue("upload"), tGo = cue("শুরু", 69);
  return (
    <Scene from={59.9} to={70.7}>
      <Stage>
        <Ground y={GY} w={1920} />
        {/* পর্ব ১: প্রস্তুতি */}
        <g opacity={1 - ease(t, tUp, 0.4)}>
          <G at={60.1} x={330} y={GY} s={1.45} idle={1.5}><Person kind="teacher" pose={t > cards[0].at ? "tap" : "stand"} /></G>
          <G at={60.0} x={820} y={GY} cfg={SPRING.soft}><Desk w={560} /></G>
          <G at={60.15} x={820} y={GY - 130}>
            <Laptop w={400}>
              {cards.map((c, i) => (<rect key={i} x={30} y={30 + i * 62} width={180 + i * 40} height={36} rx={8} fill={alpha(i === 2 ? T.accent : T.data, 0.25 + 0.6 * ease(t, tSet + 0.6 + i * 0.15, 0.3))} />))}
            </Laptop>
          </G>
          {cards.map((c, i) => {
            const x0 = 1440, y0 = 300 + i * 160;
            const x = x0 + (820 - x0) * suck, y = y0 + (GY - 330 - y0) * suck;
            const p = ease(t, c.at, 0.4);
            return (
              <g key={i} opacity={p * (1 - suck * 0.9)} transform={`translate(${x} ${y + (1 - p) * 30}) scale(${1 - suck * 0.6})`}>
                <rect x={-230} y={-62} width={460} height={124} rx={20} fill={T.surface} stroke={i === 2 ? T.accent : T.data} strokeWidth={3} />
                <rect x={-200} y={-30} width={60} height={60} rx={12} fill={alpha(i === 2 ? T.accent : T.data, 0.2)} />
                {i === 2 ? [0, 1, 2].map((k) => <rect key={k} x={-188} y={-20 + k * 16} width={36} height={8} rx={4} fill={T.accent} />) : <Txt x={-170} y={14} size={36} color={T.data}>{i === 0 ? "?" : "✓"}</Txt>}
                <Txt x={-120} y={12} size={36} anchor="start" en={c.en} color={T.text}>{c.label}</Txt>
              </g>
            );
          })}
        </g>
        {/* পর্ব ২: আপলোড */}
        {t > tUp - 0.1 && (<g>
          <G at={tUp} x={360} y={GY} cfg={SPRING.soft}><g transform="translate(0 -60)"><Khata w={240} h={160} lines={4} seed={51} /></g></G>
          <G at={tUp + 0.2} x={360} y={420} s={0.8} idle={3} rot={-8}><Phone w={180} h={320}><rect x={10} y={40} width={136} height={100} rx={6} fill={alpha(T.paper, 0.9)} /></Phone></G>
          <g transform="translate(360 430)"><Flash p={ease(t, tCam, 0.4)} /></g>
          <G at={tScan - 0.2} x={830} y={GY} cfg={SPRING.soft}><Scanner w={320} scan={t > tScan ? 0.5 + 0.5 * Math.sin(t * 8) : 0} /></G>
          {/* স্ক্যান থেকে PDF */}
          <G at={cue("PDF") } x={830} y={520} cfg={SPRING.pop}>
            <rect x={-70} y={-90} width={140} height={180} rx={10} fill={T.paper} stroke={T.line} strokeWidth={4} />
            <rect x={-70} y={40} width={140} height={50} rx={0} fill={T.bad} />
            <Txt x={0} y={78} size={34} en color="#fff">PDF</Txt>
            {[0, 1, 2].map((k) => <rect key={k} x={-50} y={-66 + k * 26} width={100} height={8} rx={4} fill={T.paperLine} />)}
          </G>
          <G at={tUp + 0.1} x={1520} y={GY} cfg={SPRING.soft}><Engine w={360} h={300} on={ease(t, tGo, 0.5)} /></G>
          <Beam d="M 420 380 C 800 240, 1200 240, 1400 420" len={1150} at={tUpl} dur={0.8} color={T.data} />
          <Beam d="M 900 520 C 1100 520, 1250 560, 1340 600" len={480} at={tUpl + 0.2} dur={0.6} color={T.data} />
          <FlowDots d="M 420 380 C 800 240, 1200 240, 1400 420" n={6} at={tUpl + 0.8} />
          <FlowDots d="M 900 520 C 1100 520, 1250 560, 1340 600" n={4} at={tUpl + 0.8} />
          <Ring x={1520} y={GY - 150} r={120} color={T.accent} at={tGo} />
        </g>)}
      </Stage>
      <Pop at={tCam} x={360} y={220} out={70.6}><Chip tone="data" size={26}>ফোনের ক্যামেরা</Chip></Pop>
      <Pop at={tScan} x={830} y={360 + 0} out={cue("PDF") - 0.1}><Chip tone="data" size={26}>স্ক্যান</Chip></Pop>
      <Pop at={tUpl} x={960} y={250} out={70.6}><Chip tone="accent" size={30} en>Upload</Chip></Pop>
    </Scene>
  );
};

/* S10 70.7–80.6: OpenCV — বাঁকা পাতা সোজা, ছায়া সরানো; TrOCR — হাতের লেখা → text */
const S10: React.FC = () => {
  const { t } = useT();
  const tCv = cue("OpenCV"), tStraight = cue("সোজা"), tShadow = cue("ছায়া", 73.4), tOcr = cue("তারপর", 74.6);
  const tilt = lerp(t, tStraight, 0.7, -14, 0, INOUT);
  const shade = 1 - ease(t, tShadow + 0.2, 0.8);
  const kx = lerp(t, tOcr, 0.7, 760, 520, INOUT), ks = lerp(t, tOcr, 0.7, 1.15, 0.95, INOUT);
  const scanY = lerp(t, cue("বাংলা", 76.5), 2.2, -200, 200, INOUT);
  const scanning = t > cue("বাংলা", 76.5) && t < cue("বাংলা", 76.5) + 2.4;
  const typedP = ease(t, cue("পড়ে", 78.4), 1.8);
  const corners = [[-150, -200], [150, -200], [150, 200], [-150, 200]];
  const lines = ["বল = ভর × ত্বরণ", "F = ma", "Force-এর একক …", "বস্তুর ভর বাড়লে …", "ত্বরণ কমে যায়"];
  return (
    <Scene from={70.7} to={80.6}>
      <Stage>
        <ShadeDefs />
        <g transform={`translate(${kx} 490) scale(${ks}) rotate(${tilt})`}>
          <G at={70.8} cfg={SPRING.soft}>
            <Khata w={300} h={400} lines={8} seed={61} shade={shade} typed={0} />
            {/* কোণ-সনাক্তকরণ */}
            {t > tCv + 0.3 && t < tOcr && corners.map(([x, y], i) => (<g key={i} opacity={ease(t, tCv + 0.3 + i * 0.08, 0.2)}><circle cx={x} cy={y} r={12} fill={T.data} /><circle cx={x} cy={y} r={22} fill="none" stroke={T.data} strokeWidth={3} /></g>))}
            {t > tCv + 0.6 && t < tOcr && <rect x={-150} y={-200} width={300} height={400} fill="none" stroke={T.data} strokeWidth={3} strokeDasharray="14 10" opacity={ease(t, tCv + 0.6, 0.3)} />}
            {scanning && (<g><rect x={-160} y={scanY - 4} width={320} height={8} fill={T.accent} /><rect x={-160} y={scanY - 40} width={320} height={40} fill={alpha(T.accent, 0.15)} /></g>)}
          </G>
        </g>
        {/* TrOCR প্যানেল */}
        {t > tOcr && (<g>
          <G at={tOcr + 0.3} x={1340} y={490} cfg={SPRING.pop}>
            <rect x={-330} y={-230} width={660} height={460} rx={24} fill={T.surface} stroke={T.flow} strokeWidth={3} />
            <Txt x={-290} y={-178} size={26} anchor="start" en color={T.muted}>Text</Txt>
            {lines.map((s, i) => {
              const p = clamp01(typedP * lines.length - i);
              return (<g key={i} opacity={p}>
                <rect x={-290} y={-150 + i * 72} width={6} height={44} rx={3} fill={T.flow} />
                <Txt x={-266} y={-117 + i * 72} size={34} anchor="start" en={/^[A-Z]/.test(s)} color={T.text}>{s}</Txt>
              </g>);
            })}
          </G>
          <Beam d="M 690 490 L 1000 490" len={310} at={tOcr + 0.9} dur={0.5} color={T.flow} />
          <FlowDots d="M 690 490 L 1000 490" n={4} at={tOcr + 1.4} color={T.flow} />
        </g>)}
      </Stage>
      <Pop at={tCv} x={760} y={210} out={tOcr}><Chip tone="accent" size={32} en>OpenCV</Chip></Pop>
      <Pop at={tStraight} x={1250} y={380} out={tOcr}><Chip tone="good" size={28}>বাঁকা → সোজা</Chip></Pop>
      <Pop at={tShadow} x={1250} y={480} out={tOcr}><Chip tone="good" size={28}>ছায়া সরানো</Chip></Pop>
      <Pop at={cue("TrOCR")} x={850} y={300} out={80.5}><Chip tone="accent" size={32} en>TrOCR</Chip></Pop>
      <Pop at={cue("বাংলা", 76.5)} x={420} y={790}><Chip tone="data" size={26}>বাংলা</Chip></Pop>
      <Pop at={cue("ইংরেজি")} x={620} y={790}><Chip tone="data" size={26} en>English</Chip></Pop>
    </Scene>
  );
};

/* S11 80.6–85.8: অস্পষ্ট শব্দ চিহ্নিত, শিক্ষক আগে সেটাই দেখেন */
const S11: React.FC = () => {
  const { t } = useT();
  const tFuzzy = cue("অস্পষ্ট"), tMark = cue("চিহ্নিত"), tTeach = cue("শিক্ষক", 83.5);
  return (
    <Scene from={80.6} to={85.8}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={80.65} x={820} y={480} cfg={SPRING.soft}>
          <rect x={-520} y={-250} width={1040} height={500} rx={24} fill={T.surface} stroke={T.flow} strokeWidth={3} />
          {["বল = ভর × ত্বরণ", "F = ma", "বস্তুর ভর বাড়লে", "ত্বরণ কমে যায়"].map((s, i) => (
            <Txt key={i} x={-460} y={-150 + i * 100} size={44} anchor="start" en={/^[A-Z]/.test(s)} color={T.text}>{s}</Txt>
          ))}
          {/* অস্পষ্ট শব্দ: হাতের লেখার টুকরো, ড্যাশ-বক্স */}
          <g transform="translate(80 50)" opacity={ease(t, tFuzzy, 0.3)}>
            <rect x={-20} y={-56} width={260} height={84} rx={14} fill={alpha(T.warn, 0.18)} stroke={T.warn} strokeWidth={4} strokeDasharray="14 9" strokeDashoffset={-t * 30} />
            <path d="M 0 -10 q 14 -26 28 0 t 28 0 t 28 0 q 10 -30 22 -6 t 30 4 t 26 -4 t 30 2" stroke={T.text} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
          <G at={tMark} x={320} y={-6} cfg={SPRING.pop}><circle r={30} fill={T.warn} stroke={T.line} strokeWidth={3} /><Txt x={0} y={14} size={40} color={T.onAccent}>?</Txt></G>
          <Ring x={320} y={-6} r={30} color={T.warn} at={tMark} />
        </G>
        <G at={tTeach} x={1660} y={GY} s={1.4} idle={2}><Person kind="teacher" pose="point" /></G>
        <Beam d="M 1640 560 Q 1500 470 1260 486" len={420} at={cue("দেখে", 84.3)} dur={0.6} color={T.accent} w={5} />
      </Stage>
      <Pop at={tMark} x={1000} y={250}><Chip tone="warn" size={28}>অস্পষ্ট · আলাদা চিহ্ন</Chip></Pop>
      <Pop at={cue("আগে", 83.9)} x={1660} y={360}><Chip tone="accent" size={26} fill>আগে এটা দেখুন</Chip></Pop>
    </Scene>
  );
};

/* S12 85.8–98.7: বহুভাষিক embedding + LLM: উত্তর ↔ rubric point অর্থে মেলানো; অন্য ভাষার সঠিক উত্তরও নম্বর পায়; প্রতি point নম্বর + কারণ */
const S12: React.FC = () => {
  const { t } = useT();
  const tEmb = cue("embedding"), tLLM = cue("LLM"), tAns = cue("উত্তরটাকে"), tRub = cue("Rubric-এর"), tMatch = cue("মিলিয়ে");
  const tLang = cue("অন্য", 92.5), tScore = cue("point-এ", 95.5), tWhy = cue("কারণ।", 97.5);
  const pts = [0, 1, 2];
  const C = { x: 960, y: 470 };
  const pair = (i: number) => ({ x: C.x - 90 + i * 70 + (hash(i * 3) - 0.5) * 60, y: C.y - 120 + i * 110 });
  const spaceDim = 1 - 0.75 * ease(t, tLang, 0.4);
  return (
    <Scene from={85.8} to={98.7}>
      <Stage>
        {/* উত্তর-কার্ড (বাঁয়ে) */}
        <G at={85.9} x={330} y={470} cfg={SPRING.soft}>
          <rect x={-230} y={-260} width={460} height={520} rx={24} fill={T.surface} stroke={T.data} strokeWidth={3} />
          <Txt x={0} y={-205} size={34} color={T.data}>উত্তর</Txt>
          {pts.map((i) => <rect key={i} x={-180} y={-140 + i * 120} width={300 + (i % 2) * 40} height={22} rx={11} fill={alpha(T.text, 0.25)} />)}
        </G>
        {/* Rubric-কার্ড (ডানে) */}
        <G at={86.0} x={1590} y={470} cfg={SPRING.soft}>
          <rect x={-230} y={-260} width={460} height={520} rx={24} fill={T.surface} stroke={T.accent} strokeWidth={3} />
          <Txt x={0} y={-205} size={34} en color={T.accent}>Rubric</Txt>
          {pts.map((i) => (
            <g key={i}>
              <rect x={-190} y={-150 + i * 120} width={92} height={40} rx={10} fill={alpha(T.accent, 0.2)} />
              <Txt x={-144} y={-120 + i * 120} size={24} en color={T.accent}>{`P${i + 1}`}</Txt>
              <rect x={-84} y={-140 + i * 120} width={170} height={18} rx={9} fill={alpha(T.text, 0.25)} />
              {/* নম্বর + কারণ */}
              {t > tScore && (<g opacity={ease(t, tScore + i * 0.2, 0.3)}>
                <circle cx={150} cy={-130 + i * 120} r={24} fill={i === 2 ? T.warn : T.good} stroke={T.line} strokeWidth={3} />
                <Txt x={150} y={-120 + i * 120} size={26} color={T.onAccent}>{i === 2 ? "½" : "✓"}</Txt>
              </g>)}
              {t > tWhy && <rect x={-84} y={-104 + i * 120} width={(200 + (i % 2) * 50) * ease(t, tWhy + i * 0.15, 0.4)} height={10} rx={5} fill={alpha(T.data, 0.8)} />}
            </g>
          ))}
        </G>
        {/* embedding-স্পেস */}
        <g opacity={spaceDim}>
          <G at={tEmb} x={C.x} y={C.y} cfg={SPRING.soft}>
            <ellipse rx={320} ry={260} fill={alpha(T.flow, 0.08)} stroke={T.flow} strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={t * 12} />
            {Array.from({ length: 28 }).map((_, i) => (<circle key={i} cx={(hash(i * 5.1) - 0.5) * 520} cy={(hash(i * 9.3) - 0.5) * 400} r={5} fill={alpha(T.muted, 0.6)} />))}
          </G>
          {pts.map((i) => {
            const P = pair(i);
            const a = ease(t, tAns + i * 0.25, 0.8, INOUT), b = ease(t, tRub + i * 0.25, 0.8, INOUT);
            const ax = 450 + (P.x - 26 - 450) * a, ay = 340 + i * 120 + (P.y - (340 + i * 120)) * a;
            const bx = 1400 + (P.x + 26 - 1400) * b, by = 330 + i * 120 + (P.y - (330 + i * 120)) * b;
            const m = ease(t, tMatch + i * 0.2, 0.4);
            return (<g key={i}>
              {a > 0 && <g><circle cx={ax} cy={ay} r={13} fill={T.data} /><circle cx={ax} cy={ay} r={24} fill="none" stroke={T.data} strokeWidth={2} opacity={0.5} /></g>}
              {b > 0 && <g><circle cx={bx} cy={by} r={13} fill={T.accent} /><circle cx={bx} cy={by} r={24} fill="none" stroke={T.accent} strokeWidth={2} opacity={0.5} /></g>}
              {m > 0 && <g opacity={m}><line x1={P.x - 26} y1={P.y} x2={P.x + 26} y2={P.y} stroke={T.good} strokeWidth={5} /><circle cx={P.x} cy={P.y} r={44 * m} fill="none" stroke={T.good} strokeWidth={3} /></g>}
            </g>);
          })}
        </g>
        {/* অন্য ভাষা: ইংরেজি উত্তর ↔ বাংলা rubric */}
        {t > tLang && (<g>
          <G at={tLang} x={C.x} y={330} cfg={SPRING.pop}><rect x={-330} y={-46} width={660} height={92} rx={20} fill={T.surfaceHi} stroke={T.data} strokeWidth={3} /><Txt x={0} y={14} size={38} en color={T.text}>Force = mass × acceleration</Txt></G>
          <G at={tLang + 0.4} x={C.x} y={610} cfg={SPRING.pop}><rect x={-330} y={-46} width={660} height={92} rx={20} fill={T.surfaceHi} stroke={T.accent} strokeWidth={3} /><Txt x={0} y={14} size={40} color={T.text}>বল = ভর × ত্বরণ</Txt></G>
          <Beam d={`M ${C.x} 380 L ${C.x} 560`} len={180} at={cue("সঠিক", 93.5)} dur={0.5} color={T.good} w={6} />
          <Mark at={cue("নম্বর", 94.2)} x={C.x + 120} y={470} s={64} kind="check" />
        </g>)}
      </Stage>
      <Pop at={tEmb} x={C.x - 120} y={200} out={tLang}><Chip tone="data" size={26}>বহুভাষিক embedding</Chip></Pop>
      <Pop at={tLLM} x={C.x + 200} y={200} out={tLang}><Chip tone="accent" size={26} en icon={<span style={{ display: "inline-block", width: 14, height: 14, borderRadius: 7, background: T.accent }} />}>LLM</Chip></Pop>
      <Pop at={tMatch} x={C.x} y={770} out={tLang}><Chip tone="good" size={26}>অর্থে মিলছে</Chip></Pop>
      <Pop at={tLang + 0.2} x={C.x - 420} y={250} out={tScore}><Chip tone="data" size={24} en>English</Chip></Pop>
      <Pop at={tScore} x={1590} y={790}><Chip tone="good" size={26}>প্রতি point-এ নম্বর</Chip></Pop>
      <Pop at={tWhy} x={1590} y={160 + 20}><Chip tone="data" size={26}>+ কারণ</Chip></Pop>
    </Scene>
  );
};

/* S13 98.7–110.3: নিউটনের দ্বিতীয় সূত্র — সূত্র ঠিক: পূর্ণ নম্বর; বলের একক Newton নেই: আধা নম্বর কাটা; কারণ লেখা */
const S13: React.FC = () => {
  const { t } = useT();
  const tStu = cue("তানভীরের", 100), tF = cue("সূত্র", 102), tFull = cue("পূর্ণ"), tUnit = cue("একক", 105), tCut = cue("আধা"), tWhy = cue("কারণটা");
  return (
    <Scene from={98.7} to={110.3}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={tStu} x={250} y={GY} s={1.4} idle={2}><Person kind="student" pose="stand" happy={t > tFull && t < tCut} /></G>
        {/* খাতা */}
        <G at={98.8} x={780} y={505} cfg={SPRING.soft}>
          <rect x={-300} y={-300} width={600} height={600} rx={14} fill={T.paper} stroke={T.line} strokeWidth={4} />
          <line x1={-250} y1={-294} x2={-250} y2={294} stroke={alpha(T.bad, 0.5)} strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={-240} y1={-180 + i * 90} x2={280} y2={-180 + i * 90} stroke={T.paperLine} strokeWidth={1.5} />)}
          <Txt x={-230} y={-210} size={30} anchor="start" color={T.ink}>প্রশ্ন: নিউটনের দ্বিতীয় সূত্র</Txt>
          <g opacity={ease(t, tF - 0.3, 0.4)}><Txt x={-220} y={-110} size={64} anchor="start" en weight={700} color={T.ink}>F = ma</Txt></g>
          {t > tFull && <rect x={-232} y={-170} width={250} height={80} rx={12} fill="none" stroke={T.good} strokeWidth={5} opacity={ease(t, tFull, 0.3)} />}
          <g opacity={ease(t, tUnit - 0.3, 0.4)}>
            <Txt x={-220} y={20} size={40} anchor="start" color={T.ink}>বলের একক =</Txt>
            <rect x={40} y={-24} width={200} height={60} rx={10} fill={alpha(T.bad, 0.12)} stroke={T.bad} strokeWidth={4} strokeDasharray="12 8" />
            <Txt x={140} y={18} size={38} color={T.bad}>?</Txt>
          </g>
        </G>
        <Mark at={tFull} x={860} y={415} s={56} kind="check" />
        <Mark at={cue("লেখেনি,")} x={1090} y={515} s={52} kind="cross" />
        {/* নম্বর-ভাঙন */}
        <G at={tFull} x={1500} y={330} cfg={SPRING.pop}>
          <rect x={-300} y={-60} width={600} height={120} rx={20} fill={T.surface} stroke={T.good} strokeWidth={3} />
          <Txt x={-260} y={12} size={34} anchor="start" color={T.text}>সূত্র</Txt>
          <Txt x={260} y={12} size={34} anchor="end" color={T.good}>পূর্ণ নম্বর ✓</Txt>
        </G>
        <G at={tCut} x={1500} y={480} cfg={SPRING.pop}>
          <rect x={-300} y={-60} width={600} height={120} rx={20} fill={T.surface} stroke={T.bad} strokeWidth={3} />
          <Txt x={-260} y={12} size={34} anchor="start" color={T.text}>একক (Newton)</Txt>
          <Txt x={260} y={12} size={34} anchor="end" color={T.bad}>− আধা নম্বর</Txt>
        </G>
        <Ring x={1500} y={480} r={60} color={T.bad} at={tCut} loop={false} />
      </Stage>
      <Pop at={cue("নিউটনের", 99)} x={780} y={150 + 10} out={110.3}><Chip tone="accent" size={28}>উদাহরণ · নিউটনের দ্বিতীয় সূত্র</Chip></Pop>
      <Pop at={tStu + 0.2} x={250} y={330}><Chip tone="data" size={24}>তানভীরের মতো একজন</Chip></Pop>
      <Pop at={tWhy} x={1500} y={660}>
        <Card tone="data" w={600} pad={20}>
          <div style={{ fontSize: 24, color: T.data, fontWeight: 700 }}>কারণ</div>
          <div style={{ fontSize: 32, marginTop: 4 }}>বলের একক Newton লেখা হয়নি</div>
        </Card>
      </Pop>
    </Scene>
  );
};

export const ScenesB: React.FC = () => (<><S07 /><S08 /><S09 /><S10 /><S11 /><S12 /><S13 /></>);
