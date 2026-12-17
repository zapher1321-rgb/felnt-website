import { APP_URL } from "../../config";

const LINKS = [
  { id: "company", label: "Company" },
  { id: "products", label: "Catalogue" },
  { id: "flight-recorder", label: "Flight Recorder" },
  { id: "socialsync", label: "SocialSync" },
];

function Sun() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className="stroke-current">
      <circle cx="12" cy="12" r="5" fill="none" strokeWidth="2" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Moon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className="stroke-current">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar({ activeTab, onNavigate, theme, toggleTheme, clearThemeOverride }) {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-line/10 bg-bg/80 text-ink backdrop-blur-xs backdrop-saturate-120"
    >
      <nav aria-label="Primary" className="wrap flex h-12 items-center justify-between gap-6 max-w-[1200px] mx-auto">
        <button
          type="button"
          onClick={() => {
            clearThemeOverride();
            onNavigate("company");
          }}
          className="text-[1.375rem] font-semibold leading-none tracking-[-0.04em] transition-opacity duration-200 hover:opacity-80"
          aria-label="felnt. home"
        >
          felnt.
        </button>

        <ul className="no-scrollbar flex min-w-0 items-center gap-6 sm:gap-8">
          {LINKS.map((link) => {
            const active = activeTab === link.id;
            return (
              <li key={link.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  aria-current={active ? "page" : undefined}
                  className={`text-[0.8125rem] tracking-[-0.005em] transition-opacity duration-200 ease-apple ${
                    active ? "opacity-100" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APP_URL}
            className="hidden text-[0.8125rem] text-ink transition-opacity duration-200 ease-apple hover:opacity-80 md:block"
          >
            Sign in
          </a>
          <a
            href={APP_URL}
            className="inline-flex items-center justify-center gap-2 rounded-[4px] px-[1.1rem] py-[0.55rem] bg-[var(--accent)] text-[var(--bg)] text-[0.8125rem] font-semibold tracking-[-0.01em] transition duration-200 ease-apple active:scale-[0.96] hover:opacity-90 md:block"
          >
            Get started
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="w-7 h-7 rounded-[4px] border border-line/20 flex items-center justify-center text-ink transition duration-200 hover:bg-ink/5 md:block"
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
        </div>
      </nav>
    </header>
  );
}