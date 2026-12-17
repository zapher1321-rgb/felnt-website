import { useState } from "react";
import Section from "../ui/Section";
import EventRow from "./EventRow";
import EventDetails from "./EventDetails";

export default function IncidentVisualizer({ events }) {
  const [selectedEvent, setSelectedEvent] = useState(events[0] ?? null);

  return (
    <Section tone="gray" className="py-24 md:py-32">
      <div className="wrap">
        <h2 className="headline max-w-[18ch]">Reconstruct the sequence.</h2>
        <p className="lead mt-5 max-w-[34ch]">
          Select an event to inspect its metadata and correlation details.
        </p>

        <div className="mt-12 grid items-start gap-4 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[18px] bg-surface lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-line/10 px-4 py-3.5">
              <span className="text-[0.9375rem] font-semibold">Checkout failed</span>
              <span className="text-[0.8125rem] text-muted">{events.length} events</span>
            </div>
            <ul className="divide-y divide-line/10">
              {events.map((event) => (
                <EventRow
                  key={event.id}
                  event={event}
                  selected={selectedEvent?.id === event.id}
                  onSelect={setSelectedEvent}
                />
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <EventDetails event={selectedEvent} />
          </div>
        </div>
      </div>
    </Section>
  );
}
