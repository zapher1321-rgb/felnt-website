import Section from "../ui/Section";
import { Button } from "../ui/Button";
import { SOCIALSYNC_URL } from "../../config";

export function GetSocialSync() {
  if (SOCIALSYNC_URL) {
    return <Button href={SOCIALSYNC_URL}>Get SocialSync</Button>;
  }
  return (
    <Button disabled aria-disabled="true">
      Available soon for Windows
    </Button>
  );
}

export default function SocialSyncHero() {
  return (
    <Section tone="dark" className="py-24 md:py-32">
      <div className="wrap text-center">
        <h1 className="display mt-3">One video. Every platform. Your words.</h1>
        <p className="lead mt-6 max-w-[38ch]">
          Drop a video in a folder. Review it, write your captions, choose where it goes, and
          publish to TikTok, Instagram and YouTube from your own PC.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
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