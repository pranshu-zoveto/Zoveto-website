"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { HUB_FILM } from "@/lib/hub/content";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Plays once, without sound, when it comes into view. With reduced motion, data saver or a slow network it waits
 * for a tap and isn't downloaded. The captions are page text, so they stay sharp and the page's light shows through.
 */
export function HubFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const started = useRef(false);
  const [caption, setCaption] = useState(0);
  const [state, setState] = useState<"still" | "playing" | "paused" | "ended">("still");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const net = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || net?.saveData || /2g|3g/.test(net?.effectiveType ?? "")) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !started.current) {
          started.current = true;
          void video.play().catch(() => setState("still"));
        } else if (!entry?.isIntersecting && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (state !== "playing") return;
    let id = 0;
    const follow = () => {
      const now = ref.current?.currentTime ?? 0;
      setCaption(Math.max(0, HUB_FILM.captions.findLastIndex(([from]) => now >= from)));
      id = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(id);
  }, [state]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    started.current = true;
    if (video.paused) void video.play().catch(() => setState("still"));
    else video.pause();
  };

  const label = state === "playing" ? "Pause" : state === "ended" ? "Play again" : "Play";
  const Icon = state === "playing" ? Pause : state === "ended" ? RotateCcw : Play;

  return (
    <div className="px-3 max-lg:landscape:max-w-[calc(66svh*1.588+24px)] lg:px-0">
      <div className="flex items-center justify-between pl-2">
        <p key={caption} aria-hidden className="hub-caption text-[32px] font-medium leading-none tracking-[-0.045em] text-foreground lg:text-[40px]">
          {HUB_FILM.captions[caption]![1]}
        </p>
        <button
          type="button"
          onClick={toggle}
          aria-label={`${label} the recording`}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors duration-150 hover:bg-surface"
        >
          <Icon size={18} aria-hidden />
        </button>
      </div>
      <video
        ref={ref}
        className="mt-2.5 block h-auto w-full rounded-[14px] lg:mt-4 lg:rounded-[18px]"
        width={HUB_FILM.width}
        height={HUB_FILM.height}
        poster={HUB_FILM.poster}
        preload="none"
        muted
        playsInline
        aria-label={HUB_FILM.alt}
        onPlaying={() => setState("playing")}
        onPause={(e) => setState(e.currentTarget.ended ? "ended" : "paused")}
        onEnded={() => setState("ended")}
      >
        <source src={HUB_FILM.src} type="video/mp4" />
      </video>
    </div>
  );
}
