import AppWindow from "../ui/AppWindow";
import { StatusDot } from "../ui/StatusDot";
import { TRACE_EVENTS_MOCK } from "../../data/traceEvents";

const TONE = { info: "neutral", warn: "warn", error: "bad" };

// A read-only look at one reconstructed incident, used in the product tiles.
export default function EventStreamPreview({ className = "" }) {
  return (
    <AppWindow title="Flight Recorder" className={className}>
      <div className="p-5 sm:p-6">
        <div className="text-[0.9375rem] font-semibold">Checkout failed</div>
        <div className="text-[0.8125rem] text-muted">Trace tr_99f28a1c, 5 events</div>

        <ul className="mt-4 divide-y divide-line/10 rounded-xl border border-line/10 bg-bg">
          {TRACE_EVENTS_MOCK.map((event) => (
            <li
              key={event.id}
              className={`flex items-center justify-between gap-3 px-4 py-3 ${
                event.severity === "error" ? "bg-bad/10" : ""
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <StatusDot tone={TONE[event.severity]} />
                <span className="truncate font-mono text-[0.8125rem]">{event.type}</span>
              </span>
              <span className="shrink-0 text-[0.75rem] text-muted">{event.service}</span>
            </li>
          ))}
        </ul>
      </div>
    </AppWindow>
  );
}
