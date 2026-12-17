import Section from "../ui/Section";
import { Button } from "../ui/Button";
import EventStreamPreview from "../flight-recorder/EventStreamPreview";
import PublishVisual from "../socialsync/PublishVisual";
import { APP_URL } from "../../config";

// Large product tiles with the product cropped at the bottom of the tile.
function Tile({ tone, name, tagline, links, children }) {
  return (
    <article
      className={`tone-${tone} flex min-h-[600px] flex-col overflow-hidden border border-line/15 bg-surface text-center text-ink`}
    >
      <div className="px-6 pt-12 sm:px-10">
        <h3 className="title">{name}</h3>
        <p className="lead mx-auto mt-3 max-w-[26ch]">{tagline}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">{links}</div>
      </div>
      <div className="mt-auto px-6 pt-12 sm:px-10">{children}</div>
    </article>
  );
}

export default function ProductTiles({ onNavigate }) {
  return (
    <Section tone="dark" className="py-24 md:py-32">
      <div className="wrap">
        <h2 className="headline max-w-[16ch] center">Two products. One idea: a clear record.</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Tile
            tone="dark"
            name="Flight Recorder"
            tagline="A black box for your software."
            links={
              <>
                <Button href={APP_URL}>Open dashboard</Button>
                <Button variant="secondary" onClick={() => onNavigate("flight-recorder")}>Learn more</Button>
              </>
            }
          >
            <div className="relative h-[200px] overflow-hidden">
              <EventStreamPreview className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </Tile>

          <Tile
            tone="light"
            name="SocialSync"
            tagline="Post one video everywhere. Say every word yourself."
            links={
              <>
                <Button variant="secondary" onClick={() => onNavigate("socialsync")}>Learn more</Button>
              </>
            }
          >
            <div className="relative h-[200px] overflow-hidden">
              <PublishVisual animate={false} className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </Tile>
        </div>
        <p className="copy mt-8 text-center">More products are in development.</p>
      </div>
    </Section>
  );
}