export default function EventDetails({ event }) {
  if (!event) {
    return (
      <aside className="rounded-[18px] bg-surface p-6 text-[0.9375rem] text-muted">
        Select an event to inspect it.
      </aside>
    );
  }

  return (
    <aside className="rounded-[18px] bg-surface p-6">
      <h3 className="subtitle break-words font-mono text-[1.0625rem]">{event.type}</h3>
      <p className="copy mt-2">{event.message}</p>

      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 text-[0.8125rem]">
        <Detail label="Event" value={event.id} />
        <Detail label="Service" value={event.service} />
        <Detail label="Trace" value={event.trace_id} />
        <Detail label="Request" value={event.request_id} />
      </dl>

      <div className="mt-6">
        <div className="mb-2 text-[0.8125rem] font-semibold">Metadata</div>
        <pre className="overflow-x-auto rounded-xl bg-bg p-4 font-mono text-[0.75rem] leading-relaxed text-ink">
          {JSON.stringify(event.metadata, null, 2)}
        </pre>
      </div>
    </aside>
  );
}

function Detail({ label, value }) {
  return (
    <div className="min-w-0">
      <dt className="text-muted">{label}</dt>
      <dd className="mt-0.5 break-all font-mono">{value}</dd>
    </div>
  );
}
