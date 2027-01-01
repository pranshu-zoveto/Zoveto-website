"use client";

import { useState } from "react";
import { HubDialog } from "@/components/hub/HubDialog";
import { HUB_VIDEOS, type HubVideo } from "@/lib/hub/content";
import { trackHub } from "@/lib/hub/track";

/** Any link or button with data-hub-video="id" can open a film; see useHubVideoTriggers in HubVideoHost. */
export function HubVideoDialog({ video, onClose }: { video: HubVideo | null; onClose: () => void }) {
  const [failed, setFailed] = useState(false);
  return (
    <HubDialog open={video !== null} onClose={onClose} title={video?.title ?? "Product video"}>
      {video ? (
        <div className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto bg-surface">
          {failed ? (
            <p role="alert" className="p-6 text-base text-foreground">
              The video did not load. Check your connection, then close this and try again.
            </p>
          ) : (
            <video
              key={video.id}
              className="mx-auto block max-h-full w-full object-contain"
              width={video.width}
              height={video.height}
              poster={video.poster}
              controls
              autoPlay
              muted
              playsInline
              onPlay={() => trackHub("video_play", { label: video.id })}
              onError={() => setFailed(true)}
            >
              <source src={video.src} type="video/mp4" onError={() => setFailed(true)} />
            </video>
          )}
          <p className="px-5 py-4 text-sm text-muted">{video.text} No sound. Shown with demonstration data.</p>
        </div>
      ) : null}
    </HubDialog>
  );
}

export function findHubVideo(id: string | undefined): HubVideo | null {
  return HUB_VIDEOS.find((v) => v.id === id) ?? null;
}
