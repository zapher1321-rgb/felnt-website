import Section from "../ui/Section";
import PrincipleCard from "./PrincipleCard";

const PRINCIPLES = [
  {
    number: "01",
    title: "One painful problem at a time.",
    description:
      "Each product starts with a single operational problem and solves it completely before anything else is added.",
  },
  {
    number: "02",
    title: "Reliable evidence before intelligence layers.",
    description:
      "A clear, trustworthy record comes first. Anything smarter is built on top of it, never in place of it.",
  },
  {
    number: "03",
    title: "Products that stand alone and work together.",
    description:
      "Every product earns its place on its own. Over time they connect into one coherent set of tools.",
  },
];

export default function CompanyPrinciples() {
  return (
    <Section tone="dark" className="py-24 md:py-32">
      <div className="wrap">
        <h2 className="headline max-w-[18ch]">Progressive execution over premature scaling.</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {PRINCIPLES.map((p) => (
            <PrincipleCard key={p.title} number={p.number} {...p} />
          ))}
        </div>
      </div>
    </Section>
  );
}