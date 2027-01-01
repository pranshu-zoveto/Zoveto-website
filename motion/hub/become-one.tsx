// "Six become one": six departments drift out of step, fall into one line, and that line turns out to be a real
// order's stage strip. The camera follows it, big enough to read on a phone, then steps back to the whole screen.
// The interface is a capture of the demo company, never redrawn. Sources: assets/SOURCES.md.
// Render: raea render become-one.tsx out/become-one.mp4
import { easeInOut, easeOut, film, mix, ramp, useFrame } from "raea";
import { For } from "solid-js";
import medium from "./assets/Geist-Medium.woff2";
import regular from "./assets/Geist-Regular.woff2";
import day from "./assets/order-tracker.png";
import { FONT, FPS, H } from "./tokens";

const S = 1080;
const TOTAL = 10;
const M = 48;
// The window the product is seen through. Same shape as the capture, so the last frame shows all of it.
const WW = S - M * 2;
const WH = Math.round((WW * 1676) / 2846);
const WY = S - M - WH;

const TEAMS = [
  ["Sales", 300, -120],
  ["Stock", 480, 130],
  ["Buying", 210, -130],
  ["Production", 190, 120],
  ["Billing", 560, -150],
  ["Staff", 120, 220],
] as const;
const ROW = 158;
const LAND = 1.25; // rows lock to one edge
const FALL = 1.85; // rows drop into one line
const OPEN = 2.3; // the line opens into the product
const PAN = [3.0, 7.5] as const;
const BACK = [7.7, 8.7] as const;

const CLOSE = 5.45;
const TOP = 0.2415; // customer card and stage strip, nothing cut through
const STRIP = [0.346, 0.413] as const;

const pan = (t: number) => mix(0.118, 1 - 1 / CLOSE, easeInOut(ramp(t, PAN[0], PAN[1])));
const WORDS = [
  ["Ordered.", 0],
  ["Planned.", 0.285],
  ["Bought.", 0.345],
  ["Made.", 0.475],
  ["Packed.", 0.64],
  ["Sent.", 0.815],
  ["Billed.", 0.885],
] as const;
/** When the middle of the window reaches each word's stage. */
const CUES = WORDS.map(([, at]) => {
  if (at === 0) return OPEN + 0.35;
  for (let f = 0; f < TOTAL * FPS; f++) if (pan(f / FPS) + 0.5 / CLOSE >= at) return f / FPS;
  return PAN[1];
});

function Line(props: { t: number; from: number; to: number; text: string }) {
  const on = () => easeOut(ramp(props.t, props.from, props.from + 0.2));
  return (
    <div
      style={{
        position: "absolute",
        left: `${M - 6}px`,
        top: "96px",
        opacity: props.t < props.from || props.t >= props.to ? 0 : on(),
        translate: `0px ${mix(34, 0, on())}px`,
        "font-family": FONT,
        "font-size": "150px",
        "line-height": "1",
        "font-weight": "500",
        "letter-spacing": "-7px",
        "white-space": "nowrap",
        color: H.white,
      }}
    >
      {props.text}
    </div>
  );
}

function BecomeOne() {
  const f = useFrame();
  const t = () => f() / FPS;
  const open = () => easeInOut(ramp(t(), OPEN, OPEN + 0.5));
  const back = () => easeInOut(ramp(t(), BACK[0], BACK[1]));
  const z = () => mix(CLOSE, 1, back());
  const band = {
    top: WY + ((STRIP[0] - TOP) * CLOSE) * WH,
    height: (STRIP[1] - STRIP[0]) * CLOSE * WH,
  };
  const top = () => mix(band.top, WY, open());
  const height = () => mix(band.height, WH, open());
  const x = () => -pan(t()) * z() * WW * (1 - back());
  const y = () => -TOP * z() * WH * (1 - back()) + (WY - top());
  const screen = () => (
    <img src={day} style={{ position: "absolute", left: `${x()}px`, top: `${y()}px`, width: `${WW * z()}px`, height: `${WH * z()}px` }} />
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: H.petrol, overflow: "hidden" }}>
      <For each={TEAMS}>
        {([name, start, drift], i) => {
          const home = (S - ROW * TEAMS.length) / 2 + i() * ROW;
          const lock = () => easeInOut(ramp(t(), LAND - 0.55 + i() * 0.05, LAND + i() * 0.05));
          const fall = () => ramp(t(), FALL + (5 - i()) * 0.02, OPEN + 0.08) ** 3;
          const left = () => mix(start + drift * ramp(t(), 0, LAND), M - 6, lock());
          return (
            <div
              style={{
                position: "absolute",
                left: "0px",
                top: "0px",
                translate: `${left()}px ${mix(home, band.top + band.height / 2 - 75, fall())}px`,
                opacity: 1 - ramp(t(), OPEN, OPEN + 0.1),
                "font-family": FONT,
                "font-size": "150px",
                "line-height": "1",
                "font-weight": "500",
                "letter-spacing": "-7px",
                "white-space": "nowrap",
                color: H.white,
              }}
            >
              {name}
            </div>
          );
        }}
      </For>

      <div
        style={{
          position: "absolute",
          left: `${M}px`,
          top: `${top()}px`,
          width: `${WW}px`,
          height: `${height()}px`,
          overflow: "hidden",
          "border-radius": "22px",
          opacity: ramp(t(), OPEN - 0.05, OPEN + 0.05),
        }}
      >
        {screen()}
      </div>

      <For each={WORDS}>{([text], i) => <Line t={t()} text={text} from={CUES[i()]!} to={CUES[i() + 1] ?? BACK[0] + 0.25} />}</For>
      <Line t={t()} text="One system." from={BACK[0] + 0.45} to={TOTAL + 1} />
      <div
        style={{
          position: "absolute",
          left: `${M}px`,
          top: "286px",
          opacity: ramp(t(), OPEN + 0.5, OPEN + 0.8),
          "font-family": FONT,
          "font-size": "46px",
          "letter-spacing": "-1.2px",
          color: H.haze,
        }}
      >
        {t() < BACK[0] + 0.45 ? "One order, start to finish" : "Every team on the same page"}
      </div>
    </div>
  );
}

export default film({ width: S, height: S, fps: FPS, frames: TOTAL * FPS, fonts: [regular, medium], view: () => <BecomeOne /> });
