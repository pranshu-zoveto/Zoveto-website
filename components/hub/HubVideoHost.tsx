"use client";

import { useEffect, useState } from "react";
import { findHubVideo, HubVideoDialog } from "@/components/hub/HubVideos";
import type { HubVideo } from "@/lib/hub/content";

/**
 * One dialog for the whole page. Openers are ordinary links to the .mp4 (data-hub-video="id"), so they still
 * play the film if this script never loads.
 */
export function HubVideoHost() {
  const [video, setVideo] = useState<HubVideo | null>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-hub-video]");
      const found = findHubVideo(el?.dataset.hubVideo);
      if (!found) return;
      e.preventDefault();
      setVideo(found);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return <HubVideoDialog video={video} onClose={() => setVideo(null)} />;
}
