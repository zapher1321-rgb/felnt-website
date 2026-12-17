import { StatusDot } from "../ui/StatusDot";

const TONE = { info: "neutral", warn: "warn", error: "bad" };
const LABEL = { info: "Info", warn: "Warning", error: "Error" };

export default function EventRow({ event, selected, onSelect }) {
  const tone = TONE[event.severity] ?? "neutral";

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(event)}
        aria-pressed={selected}
        className={`flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition duration-200 ease-apple ${
          selected ? "bg-ink text-bg" : "hover:bg-ink/5"
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <StatusDot tone={tone} className={selected ? "ring-2 ring-bg/40" : ""} />
          <span className="min-w-0">
            <span className="block truncate font-mono text-[0.8125rem]">{event.type}</span>
            <span className={`block truncate text-[0.75rem] ${selected ? "text-bg/70" : "text-muted"}`}>
              {event.service}
            </span>
          </span>
        </span>
        <span className="shrink-0 text-right">
          <span className={`block text-[0.75rem] ${selected ? "text-bg/70" : "text-muted"}`}>
            {event.timestamp.split(" ")[0]}
          </span>
          <span className={`block text-[0.75rem] ${selected ? "text-bg/70" : "text-muted"}`}>
            {LABEL[event.severity] ?? "Info"}
          </span>
        </span>
      </button>
    </li>
  );
}
