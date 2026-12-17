import Section from "../ui/Section";
import { Button } from "../ui/Button";
import { APP_URL } from "../../config";

export default function FlightRecorderHero({ onNavigate }) {
  return (
    <Section tone="dark" className="py-24 md:py-32">
      <div className="wrap text-center">
        <h1 className="display mt-3">Know what happened.</h1>
        <p className="lead mt-6 max-w-[36ch]">
          Flight Recorder captures and correlates software events so developers can reconstruct
          incidents instead of piecing together logs manually.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <Button href={APP_URL}>Start recording</Button>
        </div>
      </div>
    </Section>
  );
}