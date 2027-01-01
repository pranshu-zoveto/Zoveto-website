// "Inside Zoveto": real product screens from the demo company, whole, then closer on the part that matters.
// No interface is redrawn. Screens are frames of yc-demo-2027/raw (synthetic data); see assets/SOURCES.md.
// Render: raea render real-screens.tsx out/real-screens.mp4
import { easeInOut, easeOut, film, mix, ramp, useFrame } from "raea";
import { For } from "solid-js";
import regular from "./assets/Geist-Regular.woff2";
import medium from "./assets/Geist-Medium.woff2";
import semibold from "./assets/Geist-SemiBold.woff2";
import tracker from "./assets/order-tracker.png";
import planning from "./assets/planning.png";
import qc from "./assets/pilot-qc.png";
import clearance from "./assets/line-clearance.png";
import { C, FONT, FPS } from "./tokens";

const W = 1280;
const H = 960;
const SCREEN_H = 800; // 1280 x 800 is the screenshots' own 16:10, so a whole screen always fits
const SHOT = 4.4; // seconds per screen
const SLIDE = 0.55;

/** x, y: the point (0-1 of the screen) the view moves towards; zoom: how close it gets. */
const SHOTS = [
  { src: tracker, title: "One order, every stage", text: "Sales, planning, production and dispatch read the same page.", x: 0, y: 0.42, zoom: 1.36 },
  { src: planning, title: "Materials checked before buying", text: "Required, usable and short, for each raw and packing material.", x: 0, y: 1, zoom: 1.4 },
  { src: qc, title: "Quality recorded on the batch", text: "Expected, actual and result for every parameter.", x: 0, y: 0, zoom: 1.4 },
  { src: clearance, title: "Line clearance before filling", text: "Filling can't close until every point is marked.", x: 0, y: 1, zoom: 1.4 },
] as const;
const TOTAL = SHOTS.length * SHOT + 0.4;

function Shot(props: { i: number; t: number }) {
  const s = SHOTS[props.i]!;
  const from = props.i * SHOT;
  const enter = () => (props.i === 0 ? 1 : easeInOut(ramp(props.t, from - SLIDE / 2, from + SLIDE / 2)));
  const leave = () =>
    props.i === SHOTS.length - 1 ? 0 : easeInOut(ramp(props.t, from + SHOT - SLIDE / 2, from + SHOT + SLIDE / 2));
  const x = () => mix(W, 0, enter()) - mix(0, W, leave());
  const close = () => easeInOut(ramp(props.t, from + 1.25, from + 2.35));
  const z = () => mix(1, s.zoom, close());
  // keep the picture's edges outside the window while it's close
  const ox = () => -(z() - 1) * W * s.x;
  const oy = () => -(z() - 1) * SCREEN_H * s.y;
  const words = () =>
    easeOut(ramp(props.t, from + (props.i === 0 ? 0 : 0.2), from + 0.6)) *
    (props.i === SHOTS.length - 1 ? 1 : 1 - ramp(props.t, from + SHOT - 0.3, from + SHOT - 0.05));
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
          translate: `${x()}px 0px`,
        }}
      >
        <img
          src={s.src}
          style={{ position: "absolute", left: `${ox()}px`, top: `${oy()}px`, width: `${W * z()}px`, height: `${SCREEN_H * z()}px` }}
        />
      </div>
      <div style={{ position: "absolute", left: "48px", top: `${SCREEN_H + 30}px`, opacity: words(), "font-family": FONT }}>
        <div style={{ "font-size": "42px", "font-weight": "600", color: C.ink, "letter-spacing": "-1.2px" }}>{s.title}</div>
      </div>
      <div style={{ position: "absolute", left: "48px", top: `${SCREEN_H + 88}px`, opacity: words(), "font-family": FONT, "font-size": "30px", color: C.muted }}>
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
      <div
        style={{ position: "absolute", left: "0px", top: `${SCREEN_H}px`, width: `${Math.max(1, W * ramp(t(), 0, TOTAL))}px`, height: "3px", background: C.accent }}
      />
    </div>
  );
}

export default film({ width: W, height: H, fps: FPS, frames: Math.round(TOTAL * FPS), fonts: [regular, medium, semibold], view: () => <Screens /> });
