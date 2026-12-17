import Section from "../ui/Section";

// A quiet note that more is coming. Not a placeholder card.
export default function PlannedProductCard() {
  return (
    <Section tone="gray" className="py-20">
      <div className="wrap text-center">
        <h2 className="title">More products are in development.</h2>
        <p className="lead mx-auto mt-4 max-w-[34ch]">
          New tools follow only after the ones before them prove useful.
        </p>
      </div>
    </Section>
  );
}
