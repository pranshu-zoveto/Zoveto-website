"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { HUB_FILM } from "@/lib/hub/content";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Plays once when it comes into view, then rests on the finished order. The poster is that same last frame,
 * so with reduced motion, data saver or a slow network nothing is missing and the video isn't downloaded.
 */
export function HubFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const started = useRef(false);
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
    <div>
      <video
        ref={ref}
        className="block h-auto w-full"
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
      <button
        type="button"
        onClick={toggle}
        className="mt-1 inline-flex h-11 items-center gap-2 rounded-xl pr-3 text-sm font-semibold text-muted transition-colors duration-150 hover:text-foreground"
      >
        <Icon size={16} aria-hidden /> {label}
      </button>
    </div>
  );
}
