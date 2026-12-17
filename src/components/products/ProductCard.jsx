import Section from "../ui/Section";
import { Button } from "../ui/Button";

// A product card: text on one side, the product visual on the other.
// `flip` swaps the sides. `tone` sets the section's colour scheme.
export default function ProductCard({ tone, name, summary, facts, primary, secondary, flip, children }) {
  return (
    <Section tone={tone} className="py-24 md:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="headline">{name}</h2>
          <p className="lead mt-5 max-w-[30ch]">{summary}</p>

          <dl className="mt-9 space-y-5">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-line/20 pt-4">
                <dt className="text-[0.9375rem] font-semibold">{fact.label}</dt>
                <dd className="copy mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            {primary && (
              <Button {...primary.props}>{primary.label}</Button>
            )}
            {secondary && (
              <Button variant="secondary">Secondary</Button>
            )}
          </div>
        </div>

        <div className="border border-line/15 bg-surface overflow-hidden max-w-[360px]">
          {children}
        </div>
      </div>
    </Section>
  );
}