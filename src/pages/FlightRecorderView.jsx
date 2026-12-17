import FlightRecorderHero from "../components/flight-recorder/FlightRecorderHero";
import IncidentVisualizer from "../components/flight-recorder/IncidentVisualizer";
import EarlyAccessCTA from "../components/flight-recorder/EarlyAccessCTA";
import { TRACE_EVENTS_MOCK } from "../data/traceEvents";

export default function FlightRecorderView({ onNavigate }) {
  return (
    <main>
      <FlightRecorderHero onNavigate={onNavigate} />
      <IncidentVisualizer events={TRACE_EVENTS_MOCK} />
      <EarlyAccessCTA />
    </main>
  );
}
