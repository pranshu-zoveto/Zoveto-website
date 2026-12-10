"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { BatteryFull, ChevronLeft, Mic, Plus, SendHorizontal, Signal, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Animated sample conversation with Zovi on WhatsApp, inside a phone frame.
 * Mirrors the real flow: "Hi" -> what Zovi can do -> "Plan" -> ranked to-dos -> open a to-do ->
 * Zovi drafts reminders -> owner says YES. Sample company and figures only.
 * Plays only while visible; shows the finished conversation when reduced motion is on.
 */

type Msg =
  | { id: string; from: "me"; text: string; time: string }
  | { id: string; from: "zovi"; body: ReactNode; time: string; actions?: string[]; button?: string };

const T = "9:02 AM";

const MESSAGES: Msg[] = [
  { id: "hi", from: "me", text: "Hi", time: T },
  {
    id: "menu",
    from: "zovi",
    time: T,
    body: (
      <>
        <p className="font-semibold">Zoveto Command Centre</p>
        <p className="mt-1">Ask me anything about your company, in English or Hindi:</p>
        <ul className="mt-1 list-disc pl-4">
          <li>How is business this week?</li>
          <li>Who owes us money?</li>
          <li>Aaj ki sale kitni hui?</li>
        </ul>
        <p className="mt-1">
          Type <b>PLAN</b>{" "}for today&apos;s growth plan.
        </p>
        <p className="mt-1 text-[10px] text-[#667781]">I only use figures recorded in Zoveto, and I always ask before I change anything.</p>
      </>
    ),
  },
  { id: "plan", from: "me", text: "Plan", time: T },
  {
    id: "todos",
    from: "zovi",
    time: T,
    body: (
      <>
        <p className="font-semibold">☀️ Good morning! Your growth plan for today</p>
        <p className="mt-1 text-[#667781]">Today&apos;s to-dos, biggest impact first</p>
        <ol className="mt-1.5 space-y-1">
          <li>
            <b>1. Collect <span className="text-[#027eb5] underline">₹3,72,992</span></b> overdue from 3 customers 💰
          </li>
          <li>
            <b>2. Get 3 stuck orders</b> worth <span className="text-[#027eb5] underline">₹7,50,980</span> out the door 🚚
          </li>
          <li>
            <b>3. Win back 3 customers</b> who stopped ordering
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "open",
    from: "zovi",
    time: T,
    body: <p>Tap a to-do to act on it: send reminders, mark it done, or skip it.</p>,
    button: "Open a to-do",
  },
  { id: "pick", from: "me", text: "1. Collect overdue", time: T },
  {
    id: "draft",
    from: "zovi",
    time: T,
    body: (
      <>
        <p>
          Drafted payment reminders for <b>Delta Power Tools</b>, <b>Kaveri Motors</b> and <b>JP Earthmovers</b> (₹3,72,992).
        </p>
        <p className="mt-1">Send from your company number?</p>
      </>
    ),
    actions: ["YES", "NO"],
  },
  { id: "yes", from: "me", text: "YES", time: T },
  {
    id: "sent",
    from: "zovi",
    time: T,
    body: <p>✅ 3 reminders sent. I&apos;ll tell you when the payments land.</p>,
  },
];

const TODO_SHEET = [
  ["Collect overdue", "₹3,72,992 from 3 customers"],
  ["Dispatch orders", "3 stuck orders worth ₹7,50,980"],
  ["Win back customers", "3 regulars stopped ordering"],
  ["Clear slow stock", "Turn ₹1 L of stuck stock into cash"],
  ["Grow next customers", "Top customer is 64% of sales"],
  ["Chase suppliers", "3 purchase orders are late"],
] as const;

type Frame = {
  at: number;
  shown: number; // how many MESSAGES are visible
  typing?: boolean; // Zovi typing indicator
  input?: string; // text in the input box
  sheet?: boolean; // to-do sheet open
  sheetPick?: boolean; // first item highlighted
  pressButton?: boolean;
  pressYes?: boolean;
};

const TIMELINE: Frame[] = [
  { at: 0, shown: 0 },
  { at: 700, shown: 0, input: "H" },
  { at: 900, shown: 0, input: "Hi" },
  { at: 1500, shown: 1 },
  { at: 1900, shown: 1, typing: true },
  { at: 3000, shown: 2 },
  { at: 5200, shown: 2, input: "P" },
  { at: 5350, shown: 2, input: "Pl" },
  { at: 5500, shown: 2, input: "Pla" },
  { at: 5650, shown: 2, input: "Plan" },
  { at: 6200, shown: 3 },
  { at: 6600, shown: 3, typing: true },
  { at: 7900, shown: 4 },
  { at: 9400, shown: 4, typing: true },
  { at: 10200, shown: 5 },
  { at: 11600, shown: 5, pressButton: true },
  { at: 12000, shown: 5, sheet: true },
  { at: 13300, shown: 5, sheet: true, sheetPick: true },
  { at: 14100, shown: 6 },
  { at: 14500, shown: 6, typing: true },
  { at: 15700, shown: 7 },
  { at: 17400, shown: 7, pressYes: true },
  { at: 17800, shown: 8 },
  { at: 18200, shown: 8, typing: true },
  { at: 19100, shown: 9 },
];
const LOOP_MS = 24000;
const FINAL: Frame = { at: 0, shown: MESSAGES.length };

export function ZoviPhoneDemo({ className }: { className?: string }) {
  const [frame, setFrame] = useState<Frame>(TIMELINE[0]!);
  const rootRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setFrame(FINAL);
      return;
    }
    let timers: number[] = [];
    let loop: number | undefined;
    const clear = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers = [];
      if (loop) window.clearTimeout(loop);
    };
    const play = () => {
      clear();
      for (const f of TIMELINE) timers.push(window.setTimeout(() => setFrame(f), f.at));
      loop = window.setTimeout(play, LOOP_MS);
    };
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      play();
      return clear;
    }
    let running = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !running) {
          running = true;
          play();
        } else if (!entry?.isIntersecting && running) {
          running = false;
          clear();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  // Keep the newest message in view.
  useEffect(() => {
    const c = chatRef.current;
    if (c) c.scrollTo({ top: c.scrollHeight, behavior: "smooth" });
  }, [frame.shown, frame.typing]);

  const visible = MESSAGES.slice(0, frame.shown);

  return (
    <div ref={rootRef} className={cn("relative mx-auto w-[300px] max-w-full", className)}>
      <p className="sr-only">
        Sample conversation: the owner says Hi, Zovi lists what it can answer, the owner types Plan and gets today&apos;s
        to-dos ranked by impact, opens the first to-do, and Zovi drafts payment reminders that are sent only after the owner
        replies YES.
      </p>
      {/* Phone frame */}
      <div
        aria-hidden
        className="relative overflow-hidden rounded-[44px] border-[10px] border-[#111] bg-[#111] shadow-[0_30px_60px_-20px_rgba(15,23,42,0.45)]"
        style={{ height: 600 }}
      >
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-2 z-30 h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-black" />
        <div className="relative flex h-full flex-col overflow-hidden rounded-[34px] bg-[#efeae2]">
          {/* Status bar */}
          <div className="flex h-9 shrink-0 items-end justify-between bg-[#f7f5f2] px-6 pb-1 text-[11px] font-semibold text-black">
            <span>9:02</span>
            <span className="flex items-center gap-1"><Signal size={12} strokeWidth={2.5} /><Wifi size={12} strokeWidth={2.5} /><BatteryFull size={15} strokeWidth={2} /></span>
          </div>
          {/* Chat header */}
          <div className="flex shrink-0 items-center gap-2 border-b border-black/5 bg-[#f7f5f2] px-3 py-2">
            <ChevronLeft size={20} className="-ml-1 text-[#007aff]" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1d1d1f] text-[11px] font-bold text-white">
              Z<span className="ml-[1px] inline-block h-1 w-1 -translate-y-[3px] rounded-full bg-[#4f6bff]" />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[13px] font-semibold text-black">Zovi · Zoveto</p>
              <p className="text-[10px] text-[#667781]">{frame.typing ? "typing…" : "Mehra Auto Spares · business account"}</p>
            </div>
          </div>

          {/* Messages */}
          <div ref={chatRef} className="relative flex-1 overflow-hidden px-2.5 pb-2 pt-2">
            <div className="mx-auto mb-2 w-fit rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-medium text-[#54656f] shadow-sm">
              Today
            </div>
            <div className="flex flex-col gap-1.5">
              {visible.map((m) =>
                m.from === "me" ? (
                  <div
                    key={m.id}
                    className="ml-auto max-w-[78%] animate-[zoviIn_.28s_ease-out] rounded-lg rounded-tr-sm bg-[#d9fdd3] px-2 py-1 text-[12px] leading-snug text-[#111b21] shadow-sm"
                  >
                    {m.text}
                    <span className="ml-2 inline-block translate-y-[2px] text-[9px] text-[#667781]">
                      {m.time} <span className="text-[#53bdeb]">✓✓</span>
                    </span>
                  </div>
                ) : (
                  <div key={m.id} className="mr-auto max-w-[86%] animate-[zoviIn_.28s_ease-out]">
                    <div className="rounded-lg rounded-tl-sm bg-white px-2 py-1.5 text-[12px] leading-snug text-[#111b21] shadow-sm">
                      {m.body}
                      <p className="mt-0.5 text-right text-[9px] text-[#667781]">{m.time}</p>
                      {m.button ? (
                        <div
                          className={cn(
                            "-mx-2 -mb-1.5 mt-1 border-t border-black/5 py-1.5 text-center text-[12px] font-medium text-[#027eb5] transition-colors",
                            frame.pressButton && "bg-[#e7f3fb]",
                          )}
                        >
                          ☰ {m.button}
                        </div>
                      ) : null}
                    </div>
                    {m.actions ? (
                      <div className="mt-1 grid grid-cols-2 gap-1">
                        {m.actions.map((a) => (
                          <div
                            key={a}
                            className={cn(
                              "rounded-lg bg-white py-1.5 text-center text-[12px] font-medium text-[#027eb5] shadow-sm transition-colors",
                              a === "YES" && frame.pressYes && "bg-[#e7f3fb]",
                            )}
                          >
                            {a}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ),
              )}
              {frame.typing ? (
                <div className="mr-auto flex animate-[zoviIn_.2s_ease-out] gap-1 rounded-lg rounded-tl-sm bg-white px-3 py-2.5 shadow-sm">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0]"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Input bar */}
          <div className="flex shrink-0 items-center gap-2 bg-[#f7f5f2] px-2.5 py-2">
            <Plus size={20} className="text-[#007aff]" />
            <div className="flex h-8 flex-1 items-center rounded-full border border-black/10 bg-white px-3 text-[12px] text-[#111b21]">
              {frame.input ?? ""}
              {frame.input !== undefined ? <span className="ml-[1px] h-3.5 w-px animate-pulse bg-[#25d366]" /> : null}
            </div>
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-[13px] text-white transition-colors",
                frame.input ? "bg-[#25d366]" : "bg-[#25d366]/90",
              )}
            >
              {frame.input ? <SendHorizontal size={15} /> : <Mic size={15} />}
            </span>
          </div>

          {/* To-do sheet */}
          <div
            className={cn(
              "absolute inset-x-0 bottom-0 z-20 rounded-t-2xl bg-white px-4 pb-5 pt-3 shadow-[0_-10px_30px_rgba(0,0,0,0.15)] transition-transform duration-300 ease-out",
              frame.sheet ? "translate-y-0" : "translate-y-full",
            )}
          >
            <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-black/15" />
            <p className="mb-2 text-center text-[13px] font-semibold text-black">Open a to-do</p>
            <ul className="divide-y divide-black/5">
              {TODO_SHEET.map(([title, sub], i) => (
                <li
                  key={title}
                  className={cn(
                    "rounded-md px-1 py-1.5 transition-colors",
                    i === 0 && frame.sheetPick && "bg-[#e7f3fb]",
                  )}
                >
                  <p className="text-[12px] font-medium text-black">
                    {i + 1}. {title}
                  </p>
                  <p className="text-[10.5px] text-[#667781]">{sub}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted-2">Sample conversation · demo company and figures</p>
    </div>
  );
}

export default ZoviPhoneDemo;
