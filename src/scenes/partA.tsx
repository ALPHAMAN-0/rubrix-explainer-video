// সিন ১–৬: সমস্যা ও রাহেলা ম্যাডাম-তানভীরের গল্প
import React from "react";
import { theme as T, alpha } from "../theme";
import { BN, EN } from "../fonts";
import { Scene, Stage, Pop, Chip, Card, Stamp, Mark, Ring, Beam, G, Txt, useT, lerp, focusDim } from "../components/ui";
import { Person, Bust, Khata, KhataStack, Clock, Moon, Sun, School, Desk, Lamp, Calendar, Magnifier, Bubble, Book, Ground, ShadeDefs } from "../art/kit";
import { cue, ease, sp, clamp01, countAt, toBn, hash, INOUT, SPRING } from "../motion";

const GY = 800; // ভূমি-রেখা

/* S01 0–11.0: SSC ২০২৬, পুনর্নিরীক্ষণ, ৫৬,২৫৯ জনের নম্বর বদল, একই খাতা — কেন? */
const S01: React.FC = () => {
  const { f, t } = useT();
  const tCrowd = cue("৫৬,২৫৯"), tSame = cue("খাতা", 7), tWhy = cue("কেন?", 9);
  const magX = lerp(t, cue("পুনর্নিরীক্ষণে"), 1.6, 380, 760, INOUT);
  const cols = 13, rows = 5;
  return (
    <Scene from={0} to={11.0} first>
      <Stage>
        <ShadeDefs />
        <Ground y={GY} w={1920} />
        {/* খাতার স্তূপ (বাঁয়ে) */}
        <g style={t > tCrowd ? focusDim(t, tCrowd + 0.2, tSame) : undefined}>
          <G at={0.15} x={420} y={GY} idle={0} out={tSame}><KhataStack n={26} w={250} th={10} seed={2} /></G>
          <G at={0.35} x={700} y={GY} out={tSame}><KhataStack n={20} w={230} th={10} seed={5} /></G>
          <G at={0.55} x={560} y={GY - 270} out={tSame}><Khata w={210} h={150} lines={4} seed={3} /></G>
          {/* ফলাফল-বোর্ড */}
          <G at={cue("ফল")} x={1380} y={GY} out={tCrowd} cfg={SPRING.soft}>
            <rect x={-12} y={-560} width={24} height={560} fill={T.woodDark} stroke={T.line} strokeWidth={3} />
            <rect x={-330} y={-600} width={660} height={400} rx={18} fill={T.surfaceHi} stroke={T.line} strokeWidth={4} />
            <Txt x={0} y={-540} size={36} color={T.text}>ফলাফল</Txt>
            {Array.from({ length: 5 }).map((_, i) => {
              const recheck = t > cue("পুনর্নিরীক্ষণে") + 0.6 + i * 0.15 && (i === 1 || i === 3);
              return (<g key={i} opacity={ease(t, cue("প্রকাশের") + i * 0.1, 0.3)}>
                <rect x={-280} y={-500 + i * 56} width={360} height={18} rx={9} fill={alpha(T.text, 0.18)} />
                <rect x={130} y={-506 + i * 56} width={130} height={30} rx={8} fill={recheck ? alpha(T.warn, 0.3) : alpha(T.data, 0.25)} stroke={recheck ? T.warn : "none"} strokeWidth={3} />
              </g>);
            })}
          </G>
          {/* পুনর্নিরীক্ষণ-লেন্স */}
          <G at={cue("পুনর্নিরীক্ষণে")} x={magX} y={GY - 330} out={tCrowd + 0.4} cfg={SPRING.soft}><Magnifier r={80} /></G>
        </g>
        {/* শিক্ষার্থীর ভিড় */}
        {t > tCrowd - 0.1 && t < tSame + 0.5 && (
          <g opacity={1 - ease(t, tSame, 0.35)}>
            {Array.from({ length: rows * cols }).map((_, i) => {
              const r = Math.floor(i / cols), c = i % cols;
              const x = 940 + c * 68 + (r % 2) * 34, y = 470 + r * 74;
              const at = tCrowd + 0.02 * i;
              const changed = hash(i * 3.3) < 0.38;
              const flip = changed ? ease(t, cue("বদলে") + hash(i) * 0.5, 0.3) : 0;
              return (
                <G key={i} at={at} x={x} y={y} s={0.62} dy={30} cfg={SPRING.snap}>
                  <Bust color={r % 3 === 0 ? T.uniform : r % 3 === 1 ? "#9FB4D8" : "#C9D6EA"} skin={i % 2 ? T.skin : T.skin2} />
                  {flip > 0 && <circle cx={0} cy={-60} r={42} fill="none" stroke={T.warn} strokeWidth={5} opacity={flip} />}
                </G>
              );
            })}
          </g>
        )}
        {/* একই খাতা দুটো, নম্বর আলাদা */}
        <G at={tSame} x={720} y={480} out={11.0} cfg={SPRING.pop}><Khata w={270} h={350} seed={7} lines={7} /></G>
        <G at={tSame + 0.15} x={1200} y={480} out={11.0} cfg={SPRING.pop}><Khata w={270} h={350} seed={7} lines={7} /></G>
        {t > tSame && (<>
          {/* নম্বর-মিটার: একই খাতায় দুই রকম ভরাট */}
          {[{ x: 720, v: 0.5, c: T.bad }, { x: 1200, v: 0.78, c: T.good }].map((m, k) => {
            const p = ease(t, tSame + 0.5 + k * 0.25, 0.7);
            return (<g key={k} opacity={clamp01(p * 2)}>
              <rect x={m.x - 120} y={690} width={240} height={22} rx={11} fill={T.surfaceHi} stroke={T.border} strokeWidth={2} />
              <rect x={m.x - 120} y={690} width={240 * m.v * p} height={22} rx={11} fill={m.c} />
            </g>);
          })}
          <G at={tSame + 0.3} x={960} y={490} cfg={SPRING.snap}><Txt x={0} y={20} size={90} color={T.text}>=</Txt></G>
          <G at={tSame + 1.0} x={960} y={706} cfg={SPRING.snap}><Txt x={0} y={22} size={64} color={T.bad}>≠</Txt></G>
        </>)}
        {/* কেন? */}
        <G at={tWhy} x={960} y={300} cfg={SPRING.pop} out={11.0}>
          <circle r={70} fill={alpha(T.accent, 0.15)} stroke={T.accent} strokeWidth={5} />
          <Txt x={0} y={34} size={100} color={T.accent}>?</Txt>
        </G>
      </Stage>
      <Pop at={cue("SSC")} x={560} y={300} out={tCrowd}><Chip tone="accent" size={34} en>SSC ২০২৬</Chip></Pop>
      <Pop at={cue("পুনর্নিরীক্ষণে") + 0.3} x={560} y={380} out={tCrowd}><Chip tone="data" size={26}>পুনর্নিরীক্ষণ</Chip></Pop>
      <Pop at={tCrowd} x={1380} y={300} out={tSame}>
        <Card tone="data" pad={18} style={{ textAlign: "center", minWidth: 380 }}>
          <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 96, lineHeight: 1, color: T.text }}>{toBn(countAt(t, tCrowd, 1.5, 0, 56259).toLocaleString("en-US"))}</div>
          <div style={{ fontFamily: BN, fontSize: 28, color: T.muted, marginTop: 8 }}>জন পরীক্ষার্থী · নম্বর বদলেছে</div>
        </Card>
      </Pop>
      <Pop at={tSame + 0.2} x={960} y={250} out={tWhy}><Chip tone="text" size={28}>খাতা সেই একই</Chip></Pop>
    </Scene>
  );
};

/* S02 11.0–20.9: খাতা হাতে, ৫-এ ৩.৫, দেড় নম্বর কোথায়? লাল দাগ, কারণ নেই */
const S02: React.FC = () => {
  const { f, t } = useT();
  const tScore = cue("পাঁচে"), tLost = cue("দেড়"), tRed = cue("লাল", 17), tWhy = cue("কারণ", 18);
  const cells = 5;
  return (
    <Scene from={11.0} to={20.9}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={cue("আপনি")} x={430} y={GY} s={1.5} idle={2}><Person kind="student" pose="hold" /></G>
        <G at={cue("কোথায়?", 16)} x={500} y={GY - 330} cfg={SPRING.snap}><Bubble w={120} h={90}><Txt x={0} y={22} size={64} color={T.accent}>?</Txt></Bubble></G>
        <G at={cue("খাতা", 12)} x={930} y={480} s={1} cfg={SPRING.pop}>
          <Khata w={330} h={430} seed={11} lines={8} score="৩.৫" scoreP={ease(t, tScore + 0.1, 0.5)} redLine={ease(t, tRed, 0.6, INOUT)} />
        </G>
        {/* ৫ ঘরের নম্বর-বার */}
        {t > tScore && Array.from({ length: cells }).map((_, i) => {
          const x0 = 1260 + i * 104, y0 = 340;
          const fill = Math.min(1, Math.max(0, 3.5 - i));
          const p = ease(t, tScore + 0.15 + i * 0.1, 0.35);
          const lostPart = i >= 3;
          const fly = lostPart ? ease(t, tLost + 0.3 + (i - 3) * 0.15, 1.2) : 0;
          return (
            <g key={i} opacity={p}>
              <rect x={x0} y={y0} width={92} height={92} rx={14} fill={T.surface} stroke={T.border} strokeWidth={2} />
              <rect x={x0} y={y0} width={92 * fill} height={92} rx={14} fill={T.data} opacity={0.9} />
              {lostPart && t > tLost && (
                <g transform={`translate(${x0 + (i === 3 ? 46 + 23 : 46)} ${y0 + 46 - fly * 150}) scale(${1 - fly * 0.3})`} opacity={1 - fly * 0.85}>
                  <rect x={i === 3 ? -23 : -46} y={-46} width={i === 3 ? 46 : 92} height={92} rx={12} fill="none" stroke={T.bad} strokeWidth={4} strokeDasharray="10 7" />
                  <Txt x={0} y={14} size={44} color={T.bad}>?</Txt>
                </g>
              )}
            </g>
          );
        })}
        {t > tScore && <Txt x={1520} y={490} size={30} color={T.muted} opacity={ease(t, tScore + 0.6, 0.4)}>৫-এ ৩.৫</Txt>}
        <G at={tLost} x={1680} y={250} cfg={SPRING.snap}><Txt x={0} y={0} size={34} color={T.bad}>দেড় নম্বর?</Txt></G>
        {/* কারণের ঘর ফাঁকা */}
        <G at={tWhy} x={1520} y={640} cfg={SPRING.pop}>
          <rect x={-260} y={-60} width={520} height={120} rx={18} fill={T.surface} stroke={T.border} strokeWidth={2} />
          <Txt x={-220} y={12} size={34} anchor="start" color={T.text}>কারণ:</Txt>
          <line x1={-100} y1={22} x2={220} y2={22} stroke={T.muted} strokeWidth={4} strokeDasharray="12 10" />
        </G>
        <Mark at={cue("নেই।", 19.5)} x={1730} y={640} s={60} kind="cross" />
        <Ring x={930 + 115} y={480 - 169} r={40} color={T.bad} at={tRed} />
      </Stage>
      <Pop at={tRed + 0.3} x={930} y={760}><Chip tone="bad" size={26}>শুধু লাল দাগ</Chip></Pop>
    </Scene>
  );
};

/* S03 20.9–24.6: রাহেলা ম্যাডাম, স্কুলের বাংলার শিক্ষক */
const S03: React.FC = () => {
  const { t } = useT();
  return (
    <Scene from={20.9} to={24.6}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={20.95} x={720} y={GY} s={1.1} cfg={SPRING.soft} dy={100}><School w={560} h={300} lit={t > cue("স্কুলের")} /></G>
        <G at={cue("রাহেলা")} x={1200} y={GY} s={1.55} idle={2} dy={120}><Person kind="teacher" pose="stand" happy /></G>
        <G at={cue("বাংলার")} x={1460} y={GY} s={0.7} cfg={SPRING.pop}><Book w={220} color={T.flow} /><Txt x={0} y={-72} size={40} color={T.ink}>অ আ</Txt></G>
        <Ring x={720} y={GY - 200} r={60} color={T.accent} at={cue("স্কুলের")} />
      </Stage>
      <Pop at={cue("রাহেলা") + 0.15} x={1200} y={GY - 370}><Chip tone="accent" size={32} fill>রাহেলা ম্যাডাম</Chip></Pop>
      <Pop at={cue("বাংলার")} x={1460} y={GY - 230}><Chip tone="data" size={26}>বাংলার শিক্ষক</Chip></Pop>
    </Scene>
  );
};

/* S04 24.6–31.5: রাত সাড়ে ১১টা, ২০০ খাতা, পরশু ফল; রাত ২টা, তানভীরের খাতা */
const S04: React.FC = () => {
  const { t } = useT();
  const t2 = cue("২টায়", 29);
  const hour = 11.5 + 2.5 * ease(t, t2, 0.9, INOUT);
  const tired = t > t2 + 0.5 ? 1 : 0;
  const tK = cue("২০০");
  return (
    <Scene from={24.6} to={31.5}>
      <Stage>
        <Ground y={GY} w={1920} />
        <G at={24.7} x={260} y={260} idle={3}><Moon r={50} /></G>
        <G at={24.75} x={1560} y={330} cfg={SPRING.pop}><Clock r={95} hour={hour} ring={t > t2 ? T.warn : T.data} /></G>
        <Ring x={1560} y={330} r={95} color={T.warn} at={t2} />
        {/* টেবিল, শিক্ষক, বাতি */}
        <G at={24.8} x={1210} y={GY - 40} s={1.45} idle={1.5}><Person kind="teacher" pose={t > cue("খুললেন") - 0.3 ? "hold" : "stand"} tired={tired} /></G>
        <G at={24.7} x={900} y={GY} cfg={SPRING.soft}><Desk w={820} /></G>
        <G at={24.9} x={590} y={GY - 130}><Lamp /></G>
        {[0, 1, 2, 3].map((i) => (
          <G key={i} at={tK + i * 0.12} x={640 + i * 110} y={GY - 130} cfg={SPRING.pop}><KhataStack n={14 + (i % 2) * 6} w={100} th={11} seed={i + 4} /></G>
        ))}
        <G at={cue("পরশু")} x={1560} y={GY - 10} cfg={SPRING.pop}><Calendar label="পরশু" w={170} /></G>
        <Ring x={1560} y={GY - 95} r={70} color={T.bad} at={cue("পরশু")} />
        {/* তানভীরের খাতা খোলা */}
        <G at={cue("তানভীরের", 29)} x={1330} y={560} cfg={SPRING.pop} s={0.62}><Khata w={300} h={260} lines={5} seed={21} name="তানভীর" /></G>
      </Stage>
      <Pop at={24.75} x={1560} y={490}><Chip tone={t > t2 ? "warn" : "data"} size={30}>{t > t2 ? "রাত ২টা" : "রাত সাড়ে ১১টা"}</Chip></Pop>
      <Pop at={tK} x={805} y={380}><Card tone="data" pad={14} style={{ textAlign: "center" }}><span style={{ fontSize: 64, fontWeight: 700 }}>{toBn(countAt(t, tK, 0.9, 0, 200))}</span><span style={{ fontSize: 28, color: T.muted }}> খাতা</span></Card></Pop>
      <Pop at={cue("ফল", 27.9)} x={1560} y={GY + 30} out={t2 + 0.3}><Chip tone="bad" size={24}>ফল দিতে হবে</Chip></Pop>
    </Scene>
  );
};

/* S05 31.5–37.1: সন্ধ্যায় একই উত্তরে ৮, রাতে ক্লান্ত চোখে ৬ */
const S05: React.FC = () => {
  const { t } = useT();
  const t8 = cue("আট।"), t6 = cue("ছয়।"), tTired = cue("ক্লান্ত");
  const panel = (x: number, at: number, night: boolean, score: string, tScore: number, color: string) => (
    <G at={at} x={x} y={0} dy={50} cfg={SPRING.soft}>
      <rect x={-410} y={190} width={820} height={600} rx={28} fill={alpha(night ? T.night : T.surface, 0.9)} stroke={t > tScore ? color : T.border} strokeWidth={t > tScore ? 4 : 2} />
      <g transform="translate(-280 290)">{night ? <Moon r={40} /> : <Sun r={34} />}</g>
      <Txt x={-200} y={305} size={34} anchor="start" color={T.text}>{night ? "রাত ২টা" : "সন্ধ্যা"}</Txt>
      <G x={-200} y={760} s={1.15} idle={1.5}><Person kind="teacher" pose="hold" tired={night && t > tTired ? 1 : 0} /></G>
      <g transform="translate(130 520)"><Khata w={300} h={380} seed={31} lines={7} score={score} scoreColor={color} scoreP={ease(t, tScore, 0.5)} /></g>
    </G>
  );
  return (
    <Scene from={31.5} to={37.1}>
      <Stage>
        {panel(520, 31.55, false, "৮", t8, T.good)}
        {panel(1400, 31.75, true, "৬", t6, T.bad)}
        <G at={cue("একই", 31.9)} x={960} y={520} cfg={SPRING.snap}><circle r={42} fill={T.surfaceHi} stroke={T.accent} strokeWidth={4} /><Txt x={0} y={20} size={60} color={T.accent}>=</Txt></G>
        <Ring x={1530} y={366} r={40} color={T.bad} at={t6} loop={false} />
        <Ring x={650} y={366} r={40} color={T.good} at={t8} loop={false} />
      </Stage>
      <Pop at={cue("একই", 31.9)} x={960} y={610}><Chip tone="accent" size={24}>একই রকম উত্তর</Chip></Pop>
      <Pop at={tTired} x={1200} y={840 - 30}><Chip tone="warn" size={24}>ক্লান্ত চোখ</Chip></Pop>
    </Scene>
  );
};

/* S06 37.1–47.0: তানভীর খাতা পায় — শুধু লাল সংখ্যা; ভুল কোথায় কেউ বলে না; পরের পরীক্ষায় একই ভুল */
const S06: React.FC = () => {
  const { t } = useT();
  const tNext = cue("পরের", 44), tSame = cue("ভুল", 45.5);
  const kx = lerp(t, tNext, 0.7, 1050, 830);
  const ks = lerp(t, tNext, 0.7, 1, 0.8);
  return (
    <Scene from={37.1} to={47.0}>
      <Stage>
        <Ground y={GY} w={1920} />
        {/* তানভীর হেঁটে আসে */}
        {(() => { const x = lerp(t, 37.2, 1.1, 120, 420); const walking = t < 38.3 ? Math.abs(Math.sin(t * 9)) * 6 : 0; return (
          <G at={37.2} x={x} y={GY - walking} s={1.5} idle={t > 38.3 ? 2 : 0} dy={20}><Person kind="student" pose="hold" /></G>); })()}
        <G at={cue("তার", 41.8)} x={500} y={GY - 340} cfg={SPRING.snap}><Bubble w={130} h={92}><Txt x={0} y={22} size={64} color={T.accent}>?</Txt></Bubble></G>
        <g transform={`translate(${kx} 480) scale(${ks})`}>
          <G at={cue("খাতা", 38.3)} cfg={SPRING.pop}>
            <Khata w={330} h={430} seed={21} lines={8} name="তানভীর" score="৬" scoreP={ease(t, cue("লাল", 39.6), 0.5)} highlight={t > tSame ? [3] : []} hlColor={T.bad} />
          </G>
          {/* ভুল কোথায়? প্রশ্নচিহ্ন */}
          {[0, 1, 2].map((i) => (
            <G key={i} at={cue("কোথায়,") + i * 0.15} out={tNext} x={200} y={-80 + i * 90} cfg={SPRING.snap}><Txt x={0} y={14} size={44} color={T.warn}>?</Txt></G>
          ))}
        </g>
        {t < tNext && <Ring x={1050 + 115} y={480 - 169} r={42} color={T.bad} at={cue("সংখ্যা।")} />}
        {/* কেউ বলল না: ফাঁকা কথা-বাবল + ✕ */}
        <G at={cue("কেউ")} out={tNext} x={1420} y={420} cfg={SPRING.pop}>
          <rect x={-150} y={-70} width={300} height={140} rx={50} fill={T.surfaceHi} stroke={T.border} strokeWidth={3} />
          <path d="M -60 70 L -90 110 L -20 70 Z" fill={T.surfaceHi} stroke={T.border} strokeWidth={3} />
          <line x1={-90} y1={0} x2={90} y2={0} stroke={T.muted} strokeWidth={4} strokeDasharray="12 10" />
        </G>
        <Mark at={cue("না।", 43.5)} out={tNext} x={1560} y={340} s={56} kind="cross" />
        {/* পরের পরীক্ষার খাতা */}
        <G at={tNext} x={1440} y={480} s={0.8} cfg={SPRING.pop}>
          <Khata w={330} h={430} seed={22} lines={8} name="তানভীর" highlight={t > tSame ? [3] : []} hlColor={T.bad} />
        </G>
        <Beam d="M 900 330 C 1000 200, 1240 200, 1330 330" len={500} at={tSame} dur={0.6} color={T.bad} w={5} />
        <Mark at={cue("করল।")} x={1140} y={720} s={56} kind="cross" />
      </Stage>
      <Pop at={cue("লাল", 39.6) + 0.2} x={1050} y={770} out={tNext}><Chip tone="bad" size={26}>শুধু একটা সংখ্যা</Chip></Pop>
      <Pop at={tNext} x={1440} y={230}><Chip tone="data" size={26}>পরের পরীক্ষা</Chip></Pop>
      <Pop at={tSame} x={1140} y={200}><Chip tone="bad" size={28}>একই ভুল আবার</Chip></Pop>
    </Scene>
  );
};

export const ScenesA: React.FC = () => (<><S01 /><S02 /><S03 /><S04 /><S05 /><S06 /></>);
