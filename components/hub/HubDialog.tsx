"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/** Native modal dialog: the browser traps focus, closes on Escape and returns focus to the opener. */
export function HubDialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="hub-dialog"
    >
      {open ? (
        <div className="flex h-full min-h-0 flex-col">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border py-2 pl-5 pr-2">
            <p className="text-base font-semibold text-foreground">{title}</p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-surface"
            >
              <X size={18} aria-hidden /> Close
            </button>
          </div>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
