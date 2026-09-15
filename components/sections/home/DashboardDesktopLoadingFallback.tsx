"use client";

/** Client-only fallback while `dashboard-scroll-desktop` chunk loads (`next/dynamic` cannot use Server Components here). */
export function DashboardDesktopLoadingFallback() {
  return (
    <div className="relative z-[1] hidden bg-background lg:block" style={{ height: "650vh" }}>
      <div className="relative sticky top-0 h-[100dvh] min-h-screen bg-background" aria-hidden />
    </div>
  );
}
