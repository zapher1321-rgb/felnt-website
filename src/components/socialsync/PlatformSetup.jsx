import Section from "../ui/Section";

const PLATFORMS = [
  {
    name: "YouTube",
    detail:
      "Uses the official YouTube Data API. The free daily quota covers about six uploads a day.",
  },
  {
    name: "Instagram",
    detail:
      "Publishes Reels through the official Instagram API. Needs a professional account and a free Meta developer app.",
  },
  {
    name: "TikTok",
    detail:
      "Uses TikTok's official Content Posting API. Until TikTok approves your app, posts stay private to you.",
  },
];

export default function PlatformSetup() {
  return (
    <Section tone="dark" className="py-24 md:py-32">
      <div className="wrap">
        <h2 className="headline max-w-[16ch]">Connect only what you use.</h2>
        <p className="lead mt-5 max-w-[36ch]">
          SocialSync only uses each platform&rsquo;s official tools. No passwords, no workarounds.
        </p>

        <ul className="mt-12 divide-y divide-line/20 border-y border-line/20">
          {PLATFORMS.map((p) => (
            <li key={p.name} className="grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
              <h3 className="subtitle">{p.name}</h3>
              <p className="copy">{p.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
