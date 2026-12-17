import Section from "../ui/Section";
import { Button } from "../ui/Button";
import { SOCIALSYNC_URL } from "../../config";

export default function SocialSyncCTA() {
  return (
    <Section tone="light" className="py-28 md:py-36">
      <div className="wrap text-center">
        <h2 className="headline mx-auto max-w-[16ch]">Free. Runs on your own Windows PC.</h2>
        <p className="lead mx-auto mt-5 max-w-[34ch]">
          No subscription, no account with us, and no cloud service in the middle.
        </p>
        <div className="mt-9 flex justify-center">
          {SOCIALSYNC_URL ? (
            <Button href={SOCIALSYNC_URL}>Get SocialSync</Button>
          ) : (
            <Button variant="secondary" disabled aria-disabled="true">
              Available soon
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}