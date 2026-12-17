const BASE =
  "inline-flex items-center justify-center gap-2 px-[1.4rem] py-[0.7rem] " +
  "text-[1.0625rem] leading-none tracking-[-0.01em] transition duration-200 ease-apple " +
  "active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50";

const VARIANTS = {
  primary: "bg-ink text-[var(--accent)] hover:opacity-85 active:scale-[0.98]",
  secondary: "border border-line/30 text-ink hover:bg-surface/60 dark:hover:bg-white/5",
  ghost: "text-ink hover:bg-surface/60 dark:hover:bg-white/5",
  accent: "bg-[var(--accent)] text-[var(--bg)] hover:opacity-85 active:scale-[0.98]",
};

// Pill button. Renders a link when `href` is given, otherwise a button.
export function Button({ variant = "primary", href, children, className = "", ...rest }) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`;
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

function Chevron() {
  return (
    <svg width="7" height="12" viewBox="0 0 8 14" aria-hidden="true" className="mt-px">
      <path
        d="M1 1l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// The quiet "Learn more >" link Apple uses next to its pill buttons.
export function ChevronLink({ href, children, className = "", ...rest }) {
  const classes =
    `inline-flex items-center gap-1.5 text-[1.0625rem] tracking-[-0.01em] text-ink ` +
    `hover:underline underline-offset-4 ${className}`;
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
        <Chevron />
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
      <Chevron />
    </button>
  );
}