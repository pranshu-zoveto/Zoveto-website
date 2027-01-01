// "One order, every team": the order card travels down the company and each team posts to the same record.
// Facts come from a finished order in the demo company ("Raina Testing Cosmetics", made-up data, seen 1 Jan 2027):
// SO/00012, Glow Naturals Pvt Ltd, Vitamin C Face Serum 30 ml, 60 pcs, every stage done; batches 00010 to 00012
// completed; invoice 26-27/INV/00009 posted for 12,744 rupees.
// Render: raea render one-order.tsx out/one-order.mp4
import { easeInOut, easeOut, film, mix, ramp, useFrame } from "raea";
import { For } from "solid-js";
import regular from "./assets/Geist-Regular.woff2";
import medium from "./assets/Geist-Medium.woff2";
import semibold from "./assets/Geist-SemiBold.woff2";
import { C, FONT, FPS } from "./tokens";

const W = 900;
const H = 980;
const TOP = 214;
const ROW = 98;
const SPINE = 74;

const STAGES = [
  ["Lead", "Glow Naturals asks for 60 pcs"],
  ["Sales order", "SO/00012 confirmed"],
  ["Planning", "Raw and packing material checked"],
  ["Procurement", "Material lots received"],
  ["Production", "Batches 00010 to 00012 made"],
  ["Quality control", "Batches cleared for filling"],
  ["Dispatch", "60 pcs sent"],
  ["Invoice", "INV/00009, \u20b912,744 with GST"],
] as const;

const START = 0.7; // first stage posts
const STEP = 1.18; // seconds between stages
const MOVE = 0.52; // how long the card takes to travel
const postAt = (i: number) => START + i * STEP;
const END = postAt(STAGES.length - 1) + 3.2;

/** Position of the travelling marker, in rows. It moves, then rests while the team posts. */
function marker(t: number) {
  let p = 0;
  for (let i = 1; i < STAGES.length; i++) p += easeInOut(ramp(t, postAt(i) - MOVE, postAt(i)));
  return p;
}

const abs = (style: Record<string, string>) => ({ position: "absolute" as const, "font-family": FONT, ...style });

function Row(props: { i: number; t: number }) {
  const stage = STAGES[props.i]!;
  const on = () => easeOut(ramp(props.t, postAt(props.i) - 0.06, postAt(props.i) + 0.28));
  const y = TOP + props.i * ROW;
  return (
    <>
      <div
        style={{
          ...abs({ left: "136px", top: `${y - 42}px`, "font-size": "38px", "font-weight": "600", "letter-spacing": "-0.8px" }),
          color: on() > 0.5 ? C.ink : C.faint,
        }}
      >
        {stage[0]}
      </div>
      <div
        style={{
          ...abs({ left: "136px", top: `${y + 4}px`, "font-size": "29px", "font-weight": "400", color: C.muted }),
          opacity: on(),
          translate: `${mix(-14, 0, on())}px 0px`,
        }}
      >
        {stage[1]}
      </div>
    </>
  );
}

function OneOrder() {
  const f = useFrame();
  const t = () => f() / FPS;
  const at = () => TOP + marker(t()) * ROW;
  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg }}>
      <div style={abs({ left: "44px", top: "40px", "font-size": "27px", "font-weight": "500", color: C.accent })}>
        SO/00012
      </div>
      <div style={abs({ left: "44px", top: "76px", "font-size": "42px", "font-weight": "600", color: C.ink, "letter-spacing": "-1.2px" })}>
        Vitamin C Face Serum, 60 pcs
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <rect x={44} y={148} width={W - 88} height={2} fill={C.line} />
        {/* spine: what has been posted so far is solid, what is still ahead is a hairline */}
        <rect x={SPINE - 1.5} y={TOP} width={3} height={(STAGES.length - 1) * ROW} fill={C.line} />
        <rect x={SPINE - 1.5} y={TOP} width={3} height={Math.max(0.01, at() - TOP)} fill={C.accent} />
        <For each={STAGES.slice(1)}>
          {(_, i) => <rect x={136} y={TOP + i() * ROW + 48} width={W - 180} height={1.5} fill={C.line} />}
        </For>
        <For each={STAGES}>
          {(_, i) => {
            const on = () => easeOut(ramp(t(), postAt(i()) - 0.06, postAt(i()) + 0.2));
            const y = TOP + i() * ROW;
            return (
              <g>
                <circle cx={SPINE} cy={y} r={19} fill={C.bg} stroke={on() > 0.02 ? C.accent : C.lineStrong} stroke-width={3} />
                <circle cx={SPINE} cy={y} r={Math.max(0.01, 20.5 * on())} fill={C.accent} />
                <path
                  d={`M${SPINE - 8.5} ${y + 0.5}l6 6.2 11 -12.4`}
                  fill="none"
                  stroke="#ffffff"
                  stroke-width={3.6}
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  pathLength={1}
                  stroke-dasharray="1 1"
                  stroke-dashoffset={1 - easeOut(ramp(t(), postAt(i()) + 0.08, postAt(i()) + 0.36))}
                  opacity={on()}
                />
              </g>
            );
          }}
        </For>
      </svg>
      <For each={STAGES}>{(_, i) => <Row i={i()} t={t()} />}</For>
    </div>
  );
}

export default film({
  width: W,
  height: H,
  fps: FPS,
  frames: Math.round(END * FPS),
  fonts: [regular, medium, semibold],
  view: () => <OneOrder />,
});
