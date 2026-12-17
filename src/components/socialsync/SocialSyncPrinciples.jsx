import Section from "../ui/Section";
import PrincipleCard from "../company/PrincipleCard";

const ITEMS = [
  {
    number: "01",
    title: "Nothing posts without you.",
    body:
      "New videos wait in a review queue. SocialSync never publishes on its own, and it never changes your captions or hashtags.",
  },
  {
    number: "02",
    title: "Each platform on its own.",
    body:
      "If Instagram fails, TikTok and YouTube stay published. Retry only what failed, without posting anything twice.",
  },
  {
    number: "03",
    title: "It stays on your PC.",
    body:
      "Your videos, history and logins live on your computer. The only thing that leaves is the upload to the platforms you choose.",
  },
];

export default function SocialSyncPrinciples() {
  return (
    <Section tone="dark" className="py-24 md:py-32">
      <div className="wrap">
        <h2 className="headline max-w-[18ch]">Automation for the busywork. Control for everything else.</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {ITEMS.map((item) => (
            <PrincipleCard key={item.title} number={item.number} title={item.title} description={item.body} />
          ))}
        </div>
      </div>
    </Section>
  );
}