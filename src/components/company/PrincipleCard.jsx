// One principle: a sharp-cornered card with a number, statement, and why.
export default function PrincipleCard({ number, title, description }) {
  return (
    <div className="border border-line/20 bg-surface p-6 rounded-[4px]">
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-[0.875rem] font-medium text-muted">{number}</span>
        <span className="text-[0.875rem] font-semibold text-ink">·</span>
      </div>
      <h3 className="subtitle">{title}</h3>
      <p className="copy mt-3">{description}</p>
    </div>
  );
}