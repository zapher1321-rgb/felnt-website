import Section from "../ui/Section";

const STEPS = [
  {
    number: "01",
    title: "Drop a video in the Inbox.",
    body:
      "SocialSync spots it, checks the format and adds it to your review queue.",
  },
  {
    number: "02",
    title: "Review it.",
    body:
      "See the length, size and any platform warnings. Your original file is never changed.",
  },
  {
    number: "03",
    title: "Write your words.",
    body:
      "Captions, hashtags, titles and descriptions for each platform, exactly as you type them.",
  },
  {
    number: "04",
    title: "Publish or schedule.",
    body:
      "Every platform is sent separately, and every result is recorded in your history.",
  },
];

export default function HowItWorks() {
  return (
    <Section tone="dark" id="how-it-works" className="py-24 md:py-32">
      <div className="wrap">
        <h2 className="headline max-w-[16ch]">From file to published in four steps.</h2>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.title} className="flex flex-col items-center text-center">
              <span className="text-[3rem] font-light leading-none tracking-[-0.04em] text-muted/60" aria-hidden="true">{step.number}</span>
              <h3 className="subtitle mt-2">{step.title}</h3>
              <p className="copy mt-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}