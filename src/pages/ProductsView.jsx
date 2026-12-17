import Section from "../components/ui/Section";
import ProductCard from "../components/products/ProductCard";
import PlannedProductCard from "../components/products/PlannedProductCard";
import EventStreamPreview from "../components/flight-recorder/EventStreamPreview";
import PublishVisual from "../components/socialsync/PublishVisual";
import { GetSocialSync } from "../components/socialsync/SocialSyncHero";
import { APP_URL } from "../config";

export default function ProductsView({ onNavigate }) {
  return (
    <main>
      <Section tone="light">
        <div className="wrap py-24 text-center md:py-32">
          <h1 className="display mx-auto max-w-[12ch] intro">Products.</h1>
          <p className="lead mx-auto mt-6 max-w-[34ch] intro" style={{ "--d": "120ms" }}>
            Focused tools for problems that are hard to see clearly.
          </p>
        </div>
      </Section>

      <ProductCard
        tone="dark"
        name="Flight Recorder"
        summary="Captures and correlates software events so you can reconstruct an incident in order."
        facts={[
          { label: "How it works", value: "Structured event capture, correlated by trace." },
          { label: "What you get", value: "Fast incident reconstruction without piecing logs together by hand." },
        ]}
        primary={{ label: "Open dashboard", props: { href: APP_URL } }}
        secondary={{ label: "Learn more", props: { onClick: () => onNavigate("flight-recorder") } }}
      >
        <EventStreamPreview />
      </ProductCard>

      <ProductCard
        tone="light"
        flip
        name="SocialSync"
        summary="Publishes one original video to TikTok, Instagram and YouTube, with you in charge of every word."
        facts={[
          { label: "How it works", value: "One original video on your PC, published to each platform on its own." },
          { label: "What you get", value: "No repeat uploads, and nothing posted without your approval." },
        ]}
        primary={{ label: "Learn more", props: { onClick: () => onNavigate("socialsync") } }}
        secondary={null}
      >
        <PublishVisual animate={false} className="shadow-[0_40px_90px_-30px_rgba(0,0,0,0.25)]" />
      </ProductCard>

      <PlannedProductCard />
    </main>
  );
}
