const COLORS = {
  ok: "bg-ok",
  bad: "bg-bad",
  warn: "bg-warn",
  neutral: "bg-muted",
};

// Status is the only place colour appears. A dot plus a word, never colour alone.
export function StatusDot({ tone = "neutral", className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2 w-2 shrink-0 rounded-full ${COLORS[tone]} ${className}`}
    />
  );
}

export function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="spinner inline-block h-3.5 w-3.5 shrink-0 rounded-full border-2 border-ink/20 border-t-ink"
    />
  );
}
