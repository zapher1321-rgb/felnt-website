// A calm window frame for showing product UI. The three dots are neutral on
// purpose: this brand is black and white.
export default function AppWindow({ title, children, className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-[18px] border border-line/15 bg-surface text-left text-ink ${className}`}
    >
      <div className="flex h-11 items-center border-b border-line/10 px-4">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-3 w-3 rounded-full bg-ink/20" />
          <i className="h-3 w-3 rounded-full bg-ink/20" />
          <i className="h-3 w-3 rounded-full bg-ink/20" />
        </span>
        <span className="flex-1 pr-[3.25rem] text-center text-[0.8125rem] font-medium text-muted">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}
