// "Inside Zoveto": real product screens from the demo company, in the current design, by day and by night.
// No interface is redrawn. The order tracker is followed close up from first stage to last, so nothing on it is
// skipped; every other screen is shown whole. Sources: assets/SOURCES.md.
// Render: raea render real-screens.tsx out/real-screens.mp4
import { easeInOut, easeOut, film, mix, ramp, useFrame } from "raea";
import { For } from "solid-js";
import regular from "./assets/Geist-Regular.woff2";
import semibold from "./assets/Geist-SemiBold.woff2";
import command from "./assets/command-center.png";
import tracker from "./assets/order-tracker.png";
import night from "./assets/order-tracker-night.png";
import batches from "./assets/batches.png";
import invoices from "./assets/invoices.png";
import { C, FONT, FPS } from "./tokens";

const W = 1280;
const SCREEN_H = 754; // the captures are 2846 x 1676, so a whole screen fits exactly
const H = SCREEN_H + 158;
const SLIDE = 0.6;

const SHOTS = [
  { src: command, title: "Start with what needs you", text: "Dues, stock, orders and approvals on one page.", from: 0, to: 3.6 },
  { src: tracker, title: "Follow one order to its invoice", text: "Every team works on the same page.", from: 3.6, to: 11.6 },
  { src: batches, title: "Trace every batch", text: "Each batch is tied to its order and production run.", from: 11.6, to: 14.8 },
  { src: invoices, title: "Bill from the same order", text: "GST invoices are posted to the books.", from: 14.8, to: 18.4 },
] as const;
const TOTAL = 18.4;

/** Close-up of the tracker: starts at the first stage, travels along the line, then steps back out. */
const CLOSE = 2.05;
const STAGE_Y = 0.375; // height of the stage line on the screen
function trackerView(t: number) {
  const near = easeInOut(ramp(t, 4.9, 5.9)) * (1 - easeInOut(ramp(t, 8.7, 9.7)));
  const z = mix(1, CLOSE, near);
  const along = mix(0.1, 1 - 1 / CLOSE, easeInOut(ramp(t, 6.1, 8.5)));
  const top = Math.max(0, STAGE_Y - 0.5 / CLOSE);
  return { z, x: -along * near * z * W, y: -top * near * z * SCREEN_H };
}

function Shot(props: { i: number; t: number }) {
  const s = SHOTS[props.i]!;
  const first = props.i === 0;
  const last = props.i === SHOTS.length - 1;
  const enter = () => (first ? 1 : easeInOut(ramp(props.t, s.from - SLIDE / 2, s.from + SLIDE / 2)));
  const leave = () => (last ? 0 : easeInOut(ramp(props.t, s.to - SLIDE / 2, s.to + SLIDE / 2)));
  const slide = () => mix(W, 0, enter()) - mix(0, W, leave());
  const view = () => (s.src === tracker ? trackerView(props.t) : { z: 1, x: 0, y: 0 });
  const words = () =>
    (first ? 1 : easeOut(ramp(props.t, s.from + 0.15, s.from + 0.55))) *
    (last ? 1 : 1 - ramp(props.t, s.to - 0.3, s.to - 0.05));
  const picture = (src: string, opacity: () => number) => (
    <img
      src={src}
      style={{
        position: "absolute",
        left: `${view().x}px`,
        top: `${view().y}px`,
        width: `${W * view().z}px`,
        height: `${SCREEN_H * view().z}px`,
        opacity: opacity(),
      }}
    />
  );
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: "0px",
          top: "0px",
          width: `${W}px`,
          height: `${SCREEN_H}px`,
          overflow: "hidden",
          translate: `${slide()}px 0px`,
        }}
      >
        {picture(s.src, () => 1)}
        {s.src === tracker ? picture(night, () => easeInOut(ramp(props.t, 9.5, 10.3))) : null}
      </div>
      <div style={{ position: "absolute", left: "48px", top: `${SCREEN_H + 28}px`, opacity: words(), "font-family": FONT, "font-size": "42px", "font-weight": "600", "letter-spacing": "-1.2px", color: C.ink }}>
        {s.title}
      </div>
      <div style={{ position: "absolute", left: "48px", top: `${SCREEN_H + 86}px`, opacity: words(), "font-family": FONT, "font-size": "30px", color: C.muted }}>
        {s.text}
      </div>
    </>
  );
}

function Screens() {
  const f = useFrame();
  const t = () => f() / FPS;
  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg, overflow: "hidden" }}>
      <For each={SHOTS}>{(_, i) => <Shot i={i()} t={t()} />}</For>
      <div style={{ position: "absolute", left: "0px", top: `${SCREEN_H}px`, width: `${W}px`, height: "2px", background: C.line }} />
      <div style={{ position: "absolute", left: "0px", top: `${SCREEN_H}px`, width: `${Math.max(1, W * ramp(t(), 0, TOTAL))}px`, height: "3px", background: C.accent }} />
    </div>
  );
}

export default film({ width: W, height: H, fps: FPS, frames: Math.round(TOTAL * FPS), fonts: [regular, semibold], view: () => <Screens /> });
