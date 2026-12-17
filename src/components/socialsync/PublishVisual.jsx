import { useEffect, useState } from "react";
import AppWindow from "../ui/AppWindow";
import { StatusDot, Spinner } from "../ui/StatusDot";

const PLATFORMS = [
  { id: "tiktok", name: "TikTok" },
  { id: "instagram", name: "Instagram" },
  { id: "youtube", name: "YouTube" },
];

const FINAL = { tiktok: "published", instagram: "failed", youtube: "published" };
const START = { tiktok: "uploading", instagram: "uploading", youtube: "uploading" };

const LABEL = { uploading: "Uploading", published: "Published", failed: "Failed" };
const TONE = { published: "ok", failed: "bad" };

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// The SocialSync publish screen. When `animate` is on it plays the product's
// core promise once: three platforms upload on their own, Instagram fails,
// and the visitor can retry only that one. With `animate` off it shows the
// finished state (used for the small product tiles).
export default function PublishVisual({ animate = true, className = "" }) {
  const [status, setStatus] = useState(animate ? START : FINAL);
  const [canRetry, setCanRetry] = useState(!animate);

  useEffect(() => {
    if (!animate) return undefined;
    if (prefersReducedMotion()) {
      setStatus(FINAL);
      setCanRetry(true);
      return undefined;
    }
    const timers = [
      setTimeout(() => setStatus((s) => ({ ...s, tiktok: "published" })), 1500),
      setTimeout(() => setStatus((s) => ({ ...s, youtube: "published" })), 2400),
      setTimeout(() => setStatus((s) => ({ ...s, instagram: "failed" })), 3300),
      setTimeout(() => setCanRetry(true), 3900),
    ];
    return () => timers.forEach(clearTimeout);
  }, [animate]);

  function retryInstagram() {
    setCanRetry(false);
    setStatus((s) => ({ ...s, instagram: "uploading" }));
    setTimeout(() => setStatus((s) => ({ ...s, instagram: "published" })), 1400);
  }

  return (
    <AppWindow title="SocialSync" className={className}>
      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <div
            className="flex h-16 w-9 shrink-0 items-center justify-center rounded-md bg-ink"
            aria-hidden="true"
          >
            <svg width="12" height="14" viewBox="0 0 12 14">
              <path d="M2 1l9 6-9 6z" className="fill-bg" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="truncate text-[0.9375rem] font-semibold">funny_school.mp4</div>
            <div className="text-[0.8125rem] text-muted">24 seconds, 1080 x 1920</div>
          </div>
        </div>

        <div className="rounded-xl border border-line/10 bg-bg px-4 py-3">
          <div className="text-[0.75rem] text-muted">Caption</div>
          <div className="mt-0.5 text-[0.9375rem]">
            MY CAPTION <span className="text-muted">#myhashtag #mysecondhashtag</span>
          </div>
        </div>

        <ul className="divide-y divide-line/10 rounded-xl border border-line/10 bg-bg">
          {PLATFORMS.map((p) => {
            const s = status[p.id];
            const showRetry = p.id === "instagram" && s === "failed" && canRetry && animate;
            return (
              <li key={p.id} className="flex min-h-[3.25rem] items-center justify-between gap-3 px-4">
                <span className="text-[0.9375rem] font-medium">{p.name}</span>
                <span className="flex items-center gap-3">
                  <span
                    className="flex items-center gap-2 text-[0.8125rem] text-muted"
                    aria-live="polite"
                  >
                    {s === "uploading" ? <Spinner /> : <StatusDot tone={TONE[s]} />}
                    {LABEL[s]}
                  </span>
                  {showRetry && (
                    <button
                      type="button"
                      onClick={retryInstagram}
                      className="rounded-full bg-ink px-3 py-1 text-[0.75rem] text-bg transition duration-200 ease-apple hover:opacity-85 active:scale-[0.97]"
                    >
                      Retry
                    </button>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </AppWindow>
  );
}
