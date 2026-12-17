import { useState } from "react";
import Section from "../ui/Section";
import { APP_URL } from "../../config";

export default function EarlyAccessCTA() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    const target = trimmed ? `${APP_URL}/?email=${encodeURIComponent(trimmed)}` : APP_URL;
    window.location.href = target;
  }

  return (
    <Section tone="dark" className="py-28 md:py-36">
      <div className="wrap text-center">
        <h2 className="headline mx-auto max-w-[16ch]">Start recording incidents today.</h2>
        <p className="lead mx-auto mt-5 max-w-[36ch]">
          Sign up and get an API key in under a minute. Free while we find out what developers
          actually need from this.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email address"
            className="min-w-0 flex-1 border border-line/25 bg-surface px-5 py-3 text-[1.0625rem] text-ink placeholder:text-muted focus:border-ink"
          />
          <button
            type="submit"
            className="bg-ink px-6 py-3 text-[1.0625rem] text-bg transition duration-200 ease-apple hover:opacity-85 active:scale-[0.98]"
          >
            Create account
          </button>
        </form>

        <p className="copy mt-4 text-[0.8125rem]">
          This takes you to the Flight Recorder dashboard to finish signing up.
        </p>
      </div>
    </Section>
  );
}
