// সিন ১৪–১৯: শিক্ষকের অনুমোদন, তানভীরের ফিডব্যাক, রাহেলার ঘুম, Team Rubrix, SDG 4, ধন্যবাদ
import React from "react";
import { theme as T, alpha } from "../theme";
import { BN, EN } from "../fonts";
import { Scene, Stage, Pop, Chip, Card, Mark, Ring, Beam, FlowDots, G, Txt, useT, lerp, focusDim } from "../components/ui";
import { Person, Bust, Khata, Clock, Moon, House, Laptop, Phone, Engine, Lock, Scale, Hourglass, Book, Magnifier, Ground } from "../art/kit";
import { cue, ease, clamp01, hash, INOUT, SPRING } from "../motion";

const GY = 800;

/* S14 110.3–122.6: সিদ্ধান্ত Rubrix নেয় না; শিক্ষক আসল খাতা + প্রস্তাব দেখেন; এক ট্যাপে অনুমোদন/বদল; অনুমোদন ছাড়া ফল যায় না */
const S14: React.FC = () => {
  const { t } = useT();
  const tNo = cue("সিদ্ধান্ত", 110.5), tT = cue("শিক্ষক", 112.5), tOrig = cue("আসল"), tProp = cue("প্রস্তাবিত"), tTap = cue("ট্যাপে");
  const tApprove = cue("অনুমোদন", 116.8), tChange = cue("বদলে", 118), tGate = cue("শিক্ষকের", 119);
  const gateK = ease(t, tGate, 0.5);
  // ফল-প্যাকেট: ইঞ্জিন থেকে তালা পর্যন্ত এসে আটকে যায়
  const pk = ease(t, cue("কোনো", 120.3), 0.9, INOUT);
  const bump = t > cue("কোনো", 120.3) + 0.9 ? Math.sin(Math.min(1, (t - cue("কোনো", 120.3) - 0.9) / 0.4) * Math.PI) * -18 : 0;
  return (
    <Scene from={110.3} to={122.6}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={110.4} x={260} y={GY} s={0.8} cfg={SPRING.soft}><Engine w={300} h={260} on={1} /></G>
        {/* শিক্ষক + ল্যাপটপ (গেট আসার আগে) */}
        <g opacity={1 - gateK}>
          <G at={tT} x={1680} y={GY} s={1.45} idle={2}><Person kind="teacher" pose={t > tTap - 0.2 ? "tap" : "stand"} happy={t > tApprove} /></G>
          <G at={110.6} x={960} y={GY} s={1} cfg={SPRING.soft}>
            <Laptop w={760}>
              {/* বাঁয়ে আসল খাতা */}
              <g transform="translate(180 200)" opacity={ease(t, tOrig, 0.4)}><Khata w={260} h={330} lines={7} seed={21} name="তানভীর" /></g>
              {/* ডানে প্রস্তাব */}
              <g transform="translate(350 50)" opacity={ease(t, tProp, 0.4)}>
                <rect width={340} height={64} rx={12} fill={T.surface} stroke={T.good} strokeWidth={2} />
                <text x={16} y={42} fontFamily={BN} fontWeight={700} fontSize={26} fill={T.text}>সূত্র · পূর্ণ ✓</text>
                <rect y={76} width={340} height={64} rx={12} fill={T.surface} stroke={T.bad} strokeWidth={2} />
                <text x={16} y={118} fontFamily={BN} fontWeight={700} fontSize={26} fill={T.text}>একক · − আধা</text>
                <rect y={152} width={340} height={56} rx={12} fill={alpha(T.data, 0.12)} />
                <text x={16} y={188} fontFamily={BN} fontWeight={600} fontSize={22} fill={T.data}>কারণ: একক লেখা হয়নি</text>
              </g>
              {/* বোতাম */}
              <g transform="translate(350 290)" opacity={ease(t, tTap - 0.2, 0.3)}>
                <rect width={180} height={66} rx={33} fill={t > tApprove ? T.good : alpha(T.good, 0.15)} stroke={T.good} strokeWidth={3} />
                <text x={90} y={43} textAnchor="middle" fontFamily={BN} fontWeight={700} fontSize={26} fill={t > tApprove ? T.onAccent : T.good}>✓ অনুমোদন</text>
                <rect x={196} width={150} height={66} rx={33} fill={T.surfaceHi} stroke={t > tChange && t < tChange + 1.2 ? T.accent : T.border} strokeWidth={3} />
                <text x={271} y={43} textAnchor="middle" fontFamily={BN} fontWeight={700} fontSize={26} fill={T.text}>✎ বদলান</text>
              </g>
            </Laptop>
          </G>
          <Ring x={960 - 380 + 16 + 350 + 90} y={GY - 22 - 456 + 6 + 290 + 33} r={36} color={T.good} at={tApprove - 0.25} loop={false} />
        </g>
        {/* গেট: অনুমোদন ছাড়া ফল শিক্ষার্থীর কাছে যায় না */}
        {t > tGate - 0.1 && (<g opacity={gateK}>
          <G at={tGate} x={1640} y={GY} s={1.45} idle={2}><Person kind="student" pose="stand" /></G>
          <line x1={420} y1={GY - 150} x2={1480} y2={GY - 150} stroke={alpha(T.muted, 0.6)} strokeWidth={4} strokeDasharray="14 12" />
          <G at={tGate + 0.2} x={1060} y={GY - 160} cfg={SPRING.pop}>
            <rect x={-14} y={-120} width={28} height={280} rx={8} fill={T.surfaceHi} stroke={T.line} strokeWidth={3} />
            <g transform="translate(0 -170)"><Lock s={110} open={0} /></g>
          </G>
          <g transform={`translate(${470 + (950 - 470) * pk + bump} ${GY - 150})`}>
            <rect x={-46} y={-34} width={92} height={68} rx={10} fill={T.paper} stroke={T.line} strokeWidth={4} />
            <path d="M -46 -34 L 0 6 L 46 -34" stroke={T.line} strokeWidth={4} fill="none" />
          </g>
          <Ring x={1000} y={GY - 150} r={50} color={T.bad} at={cue("কোনো", 120.3) + 0.9} />
          <Mark at={cue("না।", 122)} x={1290} y={GY - 150} s={56} kind="cross" />
        </g>)}
      </Stage>
      <Pop at={tNo} x={260} y={GY - 270} out={tGate}><Chip tone="accent" size={26}>শুধু প্রস্তাব</Chip></Pop>
      <Pop at={cue("নেয়", 111.5)} x={520} y={210} out={tGate}><Chip tone="bad" size={26}>সিদ্ধান্ত নয়</Chip></Pop>
      <Pop at={tApprove} x={1680} y={GY - 360} out={tGate}><Chip tone="good" size={26} fill>এক ট্যাপে</Chip></Pop>
      <Pop at={tGate + 0.3} x={1060} y={GY - 430}><Chip tone="accent" size={28}>শিক্ষকের অনুমোদন লাগবে</Chip></Pop>
    </Scene>
  );
};

/* S15 122.6–134.5: তানভীর পায় বাংলায় প্রতিটি নম্বরের কারণ, দুর্বল topic, অনুশীলন; পরের পরীক্ষায় নম্বর বাড়ে */
const S15: React.FC = () => {
  const { t } = useT();
  const tWhy = cue("নম্বরের"), tWeak = cue("দুর্বল"), tPrac = cue("অনুশীলন।"), tNext = cue("পরের", 131.5), tUp = cue("বাড়ে।");
  const rows = [
    { s: "সূত্র ঠিক", ok: true },
    { s: "একক নেই", ok: false },
    { s: "ব্যাখ্যা ঠিক", ok: true },
  ];
  const chart = ease(t, tNext, 0.5);
  return (
    <Scene from={122.6} to={134.5}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={122.7} x={330} y={GY} s={1.5} idle={2}><Person kind="student" pose={t > tUp ? "cheer" : "hold"} holdColor={T.surfaceHi} happy={t > tWhy} /></G>
        <g opacity={1 - chart}>
          {/* ফোনে ফিডব্যাক */}
          <G at={cue("শুধু", 123.3)} x={820} y={470} cfg={SPRING.pop}>
            <Phone w={330} h={600}>
              <text x={153} y={50} textAnchor="middle" fontFamily={BN} fontWeight={700} fontSize={28} fill={T.text}>আমার ফল</text>
              {/* আগে: শুধু একটা সংখ্যা → কেটে যায় */}
              <g opacity={1 - ease(t, tWhy - 0.4, 0.3)}>
                <circle cx={153} cy={250} r={90} fill="none" stroke={T.bad} strokeWidth={6} />
                <text x={153} y={290} textAnchor="middle" fontFamily={BN} fontWeight={700} fontSize={120} fill={T.bad}>৬</text>
                <line x1={60} y1={340} x2={246} y2={160} stroke={T.muted} strokeWidth={8} strokeLinecap="round" strokeDasharray={270} strokeDashoffset={270 * (1 - ease(t, cue("না,", 124.3), 0.3))} />
              </g>
              {rows.map((r, i) => {
                const p = ease(t, tWhy + i * 0.3, 0.35);
                return (<g key={i} opacity={p} transform={`translate(14 ${84 + i * 110})`}>
                  <rect width={278} height={92} rx={14} fill={T.surface} stroke={r.ok ? T.good : T.bad} strokeWidth={2} />
                  <circle cx={34} cy={46} r={18} fill={r.ok ? T.good : T.bad} />
                  <text x={34} y={54} textAnchor="middle" fontFamily={BN} fontWeight={700} fontSize={22} fill={T.onAccent}>{r.ok ? "✓" : "✕"}</text>
                  <text x={64} y={42} fontFamily={BN} fontWeight={700} fontSize={26} fill={T.text}>{r.s}</text>
                  <rect x={64} y={58} width={170} height={9} rx={4} fill={alpha(T.data, 0.7)} />
                </g>);
              })}
            </Phone>
          </G>
          {/* দুর্বল topic */}
          <G at={tWeak} x={1430} y={300} cfg={SPRING.pop}>
            <rect x={-280} y={-80} width={560} height={160} rx={22} fill={T.surface} stroke={T.bad} strokeWidth={3} />
            <g transform="translate(-200 0)"><Magnifier r={38} color={T.bad} /></g>
            <Txt x={-120} y={-14} size={26} anchor="start" en color={T.muted}>দুর্বল topic</Txt>
            <Txt x={-120} y={34} size={36} anchor="start" color={T.text}>বলের একক</Txt>
          </G>
          {/* অনুশীলন */}
          <G at={cue("বানানো")} x={1430} y={580} cfg={SPRING.pop}>
            <rect x={-280} y={-130} width={560} height={260} rx={22} fill={T.surface} stroke={T.accent} strokeWidth={3} />
            <Txt x={-240} y={-78} size={32} anchor="start" color={T.accent}>অনুশীলন</Txt>
            {[0, 1, 2].map((i) => { const d = t > tPrac + 0.3 + i * 0.3; return (<g key={i} transform={`translate(-240 ${-36 + i * 54})`}>
              <rect width={32} height={32} rx={8} fill={d ? T.good : "none"} stroke={d ? T.good : T.muted} strokeWidth={3} />
              {d && <path d="M 7 16 L 14 23 L 26 9" stroke={T.onAccent} strokeWidth={4} fill="none" strokeLinecap="round" />}
              <rect x={50} y={10} width={240 + i * 60} height={12} rx={6} fill={alpha(T.text, 0.25)} />
            </g>); })}
          </G>
          <Beam d="M 1000 360 L 1140 320" len={150} at={tWeak + 0.1} dur={0.4} color={T.bad} />
          <Beam d="M 1430 380 L 1430 450" len={70} at={tPrac - 0.3} dur={0.4} color={T.accent} />
        </g>
        {/* পরের পরীক্ষা: নম্বর বাড়ে */}
        {t > tNext && (<g opacity={chart}>
          <line x1={760} y1={GY} x2={1640} y2={GY} stroke={T.muted} strokeWidth={3} />
          {[{ x: 950, h: 210, c: T.muted, l: "আগে" }, { x: 1350, h: 430, c: T.good, l: "পরে" }].map((b, i) => {
            const hh = b.h * (i === 0 ? ease(t, tNext + 0.2, 0.5) : ease(t, tUp - 0.2, 0.9));
            return (<g key={i}>
              <rect x={b.x - 90} y={GY - hh} width={180} height={hh} rx={14} fill={alpha(b.c, 0.85)} stroke={T.line} strokeWidth={3} />
              <Txt x={b.x} y={GY + 44} size={30} color={T.text}>{b.l}</Txt>
            </g>);
          })}
          <Beam d="M 1040 560 Q 1150 420 1260 380" len={280} at={tUp} dur={0.5} color={T.good} w={6} dash={false} />
          <Ring x={1350} y={GY - 430} r={40} color={T.good} at={tUp} />
        </g>)}
      </Stage>
      <Pop at={cue("বাংলায়", 125)} x={820} y={135} out={tNext}><Chip tone="data" size={26}>বাংলায় প্রতিটি নম্বরের কারণ</Chip></Pop>
      <Pop at={tNext} x={1150} y={250}><Chip tone="good" size={28}>সেই topic-এ নম্বর বাড়ে</Chip></Pop>
    </Scene>
  );
};

/* S16 134.5–138.2: রাহেলা ম্যাডাম রাত ২টায় না, সময়মতো ঘুমাতে যান */
const S16: React.FC = () => {
  const { t } = useT();
  const t2 = cue("২টায়", 135), tOn = cue("সময়মতো"), tSleep = cue("ঘুমাতে");
  const hour = t < tOn ? 14 : 14 - 3.5 * ease(t, tOn, 0.8, INOUT);
  return (
    <Scene from={134.5} to={138.2}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={134.55} x={330} y={250} idle={3}><Moon r={50} /></G>
        <G at={134.6} x={860} y={GY} s={1.2} cfg={SPRING.soft}><House w={380} lightOn={1 - ease(t, tSleep, 0.4)} /></G>
        {t > tSleep && [0, 1, 2].map((i) => {
          const p = ((t - tSleep - i * 0.4) % 1.6) / 1.6;
          if (t - tSleep - i * 0.4 < 0) return null;
          return <Txt key={i} x={760 + p * 60 + i * 10} y={330 - p * 120} size={36 + i * 8} color={T.data} opacity={1 - p}>z</Txt>;
        })}
        <G at={134.7} x={1440} y={420} cfg={SPRING.pop}><Clock r={110} hour={hour} ring={t > tOn ? T.good : T.warn} /></G>
        <Mark at={t2 + 0.3} x={1580} y={300} s={56} kind="cross" />
        <Ring x={1440} y={420} r={110} color={T.good} at={tOn} loop={false} />
      </Stage>
      <Pop at={tOn + 0.2} x={1440} y={620}><Chip tone="good" size={28}>সময়মতো ঘুম</Chip></Pop>
    </Scene>
  );
};

/* S17 138.2–147.8: Team Rubrix — সময় বাঁচানো, নম্বরে সমতা, কোথায় ও কেন পিছিয়ে */
const S17: React.FC = () => {
  const { t } = useT();
  const tTeam = cue("Team"), goal = cue("লক্ষ্য।");
  const cards = [
    { x: 400, at: cue("সময়", 140.3), label: "শিক্ষকের সময় বাঁচানো" },
    { x: 960, at: cue("সমতা"), label: "নম্বরে সমতা" },
    { x: 1520, at: cue("জানানো"), label: "কোথায় ও কেন পিছিয়ে" },
  ];
  return (
    <Scene from={138.2} to={147.8}>
      <Stage>
        {/* ভূত-সারি: তিন কার্ডের জায়গা আগে থেকেই */}
        {cards.map((c, i) => (
          <rect key={`g${i}`} x={c.x - 260} y={300} width={520} height={480} rx={26} fill="none" stroke={alpha(T.text, 0.18)} strokeWidth={2} strokeDasharray="12 10" opacity={Math.min(ease(t, 138.5 + i * 0.12, 0.4), 1 - ease(t, c.at, 0.3))} />
        ))}
        {cards.map((c, i) => {
          const lit = t > goal;
          return (
            <G key={i} at={c.at} x={c.x} y={0} dy={60} cfg={SPRING.pop}>
              <rect x={-260} y={300} width={520} height={480} rx={26} fill={T.surface} stroke={lit ? T.accent : T.good} strokeWidth={lit ? 4 : 3} />
              {lit && <rect x={-260} y={300} width={520} height={480} rx={26} fill="none" stroke={T.accent} strokeWidth={14} opacity={0.15} />}
              <g transform="translate(0 640)">
                {i === 0 && <g><g transform="translate(-60 0) scale(1.1)"><Hourglass p={0.1 + 0.05 * Math.sin(t)} h={170} /></g><g transform="translate(90 -110)"><Clock r={60} hour={9 + (t - c.at) * 0.3} ring={T.good} /></g></g>}
                {i === 1 && <Scale tilt={14 * (1 - ease(t, c.at + 0.4, 1.2))} h={230} color={T.good} />}
                {i === 2 && <g>
                  <g transform="translate(-80 0)"><Bust color={T.uniform} scale={1.6} /></g>
                  {[0, 1, 2, 3].map((k) => <rect key={k} x={40 + k * 40} y={-30 - [90, 140, 60, 120][k]} width={28} height={[90, 140, 60, 120][k]} rx={6} fill={k === 2 ? T.bad : alpha(T.data, 0.7)} />)}
                  <g transform="translate(134 -120)"><Magnifier r={44} color={T.accent} /></g>
                </g>}
              </g>
              <Txt x={0} y={370} size={32} color={T.text}>{c.label}</Txt>
            </G>
          );
        })}
        {cards.map((c, i) => <Mark key={i} at={c.at + 0.5} x={c.x + 200} y={340} s={44} kind="check" />)}
      </Stage>
      <Pop at={tTeam} x={960} y={190}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span style={{ fontFamily: EN, fontWeight: 700, fontSize: 44, color: T.muted }}>Team</span>
          <span style={{ fontFamily: EN, fontWeight: 800, fontSize: 76, color: T.accent, textShadow: `0 0 26px ${alpha(T.accent, 0.45)}` }}>Rubrix</span>
        </div>
      </Pop>
      <Pop at={goal} x={960} y={830}><Chip tone="accent" size={28} fill>আমাদের লক্ষ্য</Chip></Pop>
    </Scene>
  );
};

/* S18 147.8–155.2: জাতিসংঘের SDG 4 মানসম্মত শিক্ষা — লক্ষ্য ৪.১ ও ৪.C */
const S18: React.FC = () => {
  const { t } = useT();
  const tSdg = cue("SDG"), tQ = cue("মানসম্মত"), t41 = cue("৪.১"), t4c = cue("৪.C"), tWork = cue("পূরণে");
  const ring = ease(t, tWork, 1.2, INOUT);
  const N = 14;
  return (
    <Scene from={147.8} to={155.2}>
      <Stage>
        {/* চারপাশে শিক্ষার্থী-বৃত্ত */}
        {Array.from({ length: N }).map((_, i) => {
          const a = (i / N) * Math.PI * 2 - Math.PI / 2;
          const x = 960 + Math.cos(a) * 520, y = 490 + Math.sin(a) * 300 + 40;
          const lit = ring * N > i;
          return <G key={i} at={148 + i * 0.05} x={x} y={y} s={0.75} dy={20} cfg={SPRING.snap} opacity={lit ? 1 : 0.45}><Bust color={i % 3 === 0 ? T.saree : T.uniform} skin={i % 2 ? T.skin : T.skin2} bun={i % 3 === 0} /></G>;
        })}
        <G at={tSdg - 0.2} x={960} y={480} cfg={SPRING.pop}>
          <circle r={210} fill={T.surface} stroke={T.border} strokeWidth={3} />
          <circle r={210} fill="none" stroke={T.accent} strokeWidth={10} strokeDasharray={1320} strokeDashoffset={1320 * (1 - ring)} transform="rotate(-90)" strokeLinecap="round" />
          <g transform="translate(0 -20)"><Book w={200} color={T.flow} /></g>
          <Txt x={0} y={60} size={64} en weight={800} color={T.accent}>SDG 4</Txt>
          <Txt x={0} y={112} size={30} color={T.text} opacity={ease(t, tQ, 0.4)}>মানসম্মত শিক্ষা</Txt>
        </G>
      </Stage>
      <Pop at={cue("জাতিসংঘের")} x={960} y={200}><Chip tone="data" size={28}>জাতিসংঘের টেকসই উন্নয়ন লক্ষ্য</Chip></Pop>
      <Pop at={t41} x={600} y={830}><Chip tone="accent" size={32}>লক্ষ্য ৪.১</Chip></Pop>
      <Pop at={t4c} x={1320} y={830}><Chip tone="accent" size={32}>লক্ষ্য ৪.C</Chip></Pop>
    </Scene>
  );
};

/* S19 155.2–162.15: AI প্রস্তাব দেয় → শিক্ষক সিদ্ধান্ত নেন → শিক্ষার্থীরা শেখে; ধন্যবাদ */
const S19: React.FC = () => {
  const { t } = useT();
  const tAI = cue("AI"), tT = cue("শিক্ষক", 156.5), tS = cue("তানভীরের", 158), tThanks = cue("ধন্যবাদ।");
  return (
    <Scene from={155.2} to={170}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={tAI} x={400} y={GY} s={0.95} cfg={SPRING.soft}><Engine w={320} h={280} on={1} label="AI" /></G>
        <G at={tT} x={960} y={GY} s={1.45} idle={2}><Person kind="teacher" pose="tap" happy /></G>
        <G at={tS} x={1520} y={GY} s={1.45} idle={2}><Person kind="student" pose={t > tThanks ? "cheer" : "hold"} happy /></G>
        <G at={tS + 0.3} x={1680} y={GY} s={0.6} cfg={SPRING.pop}><Book w={220} color={T.flow} /></G>
        <Beam d="M 580 560 L 840 560" len={260} at={tT - 0.2} dur={0.5} color={T.data} />
        <Beam d="M 1100 560 L 1400 560" len={300} at={tS - 0.2} dur={0.5} color={T.good} />
        <FlowDots d="M 580 560 L 840 560" n={3} at={tT + 0.3} />
        <FlowDots d="M 1100 560 L 1400 560" n={3} at={tS + 0.3} color={T.good} />
        <Mark at={cue("সিদ্ধান্ত", 157)} x={1060} y={380} s={50} kind="check" />
      </Stage>
      <Pop at={tAI + 0.1} x={400} y={GY - 340}><Chip tone="data" size={28} icon={<span style={{ fontFamily: EN }}>AI ·</span>}>প্রস্তাব দেয়</Chip></Pop>
      <Pop at={tT + 0.1} x={960} y={GY - 380}><Chip tone="good" size={28}>শিক্ষক · সিদ্ধান্ত</Chip></Pop>
      <Pop at={tS + 0.3} x={1520} y={GY - 380}><Chip tone="accent" size={28}>শিক্ষার্থী শেখে</Chip></Pop>
      <Pop at={tThanks} x={960} y={200} cfg={SPRING.pop}>
        <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 84, color: T.accent, textShadow: `0 0 30px ${alpha(T.accent, 0.4)}`, lineHeight: 1.1 }}>ধন্যবাদ</div>
      </Pop>
      <Pop at={tThanks + 0.4} x={960} y={285}><span style={{ fontFamily: EN, fontWeight: 700, fontSize: 32, color: T.muted }}>Team Rubrix</span></Pop>
    </Scene>
  );
};

export const ScenesC: React.FC = () => (<><S14 /><S15 /><S16 /><S17 /><S18 /><S19 /></>);
