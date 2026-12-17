import Section from "../ui/Section";
import { Button } from "../ui/Button";
import { APP_URL } from "../../config";

export default function CompanyOverview({ onNavigate }) {
  return (
    <Section tone="dark" className="py-24 md:py-32">
      <div className="wrap text-center">
        <p className="subtitle mt-8 intro tracking-widest text-muted uppercase">
          felnt. · Engineering Systems for Truth.
        </p>
        <h1 className="display mt-3">Engineering systems for the truth.</h1>
        <p className="lead mt-6 max-w-[36ch]">
          Focused tools that keep a clear record, so nobody has to guess.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <Button href={APP_URL}>Get started</Button>
        </div>
      </div>
    </Section>
  );
}