import { useState } from "react";
import { Button } from "./ui/Button";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setError("");
    setStatus("");
    try {
      const res = await fetch("/api/v1/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "Request failed");
      setEmail("");
      setStatus("Thanks — you're on the waitlist.");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section tone="dark" className="py-24 md:py-32 bg-surface/50">
      <div className="wrap text-center">
        <h2 className="headline max-w-[20ch] mx-auto mb-6">Stay in the know.</h2>
        <p className="lead mx-auto max-w-[36ch] text-ink/80 mb-8">
          Get product updates, release notes, and early access invites straight to your inbox.
        </p>
        <form
          onSubmit={handleSubmit}
          className="max-w-sm mx-auto space-y-4 flex flex-col sm:flex-row"
        >
          <input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
            required
            className="flex-1 rounded-none px-4 py-3 bg-bg text-ink border border-line/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors"
            aria-label="Email address"
          />
          <Button
            type="submit"
            disabled={submitting}
            className="w-auto"
          >
            {submitting ? "Sending…" : "Join"}
          </Button>
        </form>
        {status && <p className="text-green-500 text-sm mt-2">{status}</p>}
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>
    </section>
  );
}
