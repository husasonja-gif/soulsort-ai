import type { Metadata } from "next";
import { FadeIn } from "@/components/site/FadeIn";
import { ButtonLink, Eyebrow, Section } from "@/components/site/ui";
import { coaching, euro, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "1:1 executive coaching",
  description: `A ${coaching.sessions}-session executive coaching package with ${site.founder}. Confidential sessions on power, desire and the self behind the title. Start with a free 30-minute consultation.`,
  alternates: { canonical: "/executive-coaching" },
  openGraph: {
    title: "1:1 executive coaching",
    description: `A ${coaching.sessions}-session executive coaching package with ${site.founder}. Start with a free 30-minute consultation to check the fit.`,
    url: "/executive-coaching",
  },
};

const packageTotal = coaching.sessions * coaching.pricePerSession;

const youGet = [
  "Confidential 1:1 sessions online",
  "Find your authentic way to lead beyond the stereotypical molds",
  "Explore your relationship with power: what it gives & takes from you",
  "No more masks - a safe space to say it how it is",
];

const notThis = [
  "Directive consulting belongs with an advisor.",
  "If you need clinical mental healthcare, I will say so and point you elsewhere.",
  "We start with a free 30-minute consultation to check the fit. If we both want to continue, we agree, then commit to the package.",
];

export default function ExecutiveCoachingPage() {
  return (
    <>
      <Section tone="ink" className="md:py-32">
        <FadeIn>
          <Eyebrow light>1:1 executive coaching</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl md:text-7xl">
            You are successful, ambitious, self-made. But what happens when you take the suit off?
          </h1>
        </FadeIn>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone/80">
          Coaching gives you structure to examine power, <em className="accent-italic">desire</em> and leadership as
          practice, off the stage of performance.
        </p>
        <div className="mt-10 max-w-2xl border-t border-bone/15 pt-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bone/55">My clients are often</p>
          <ul className="mt-5 space-y-3 text-lg leading-relaxed text-bone/85">
            <li>Those with discerning tastes who value privacy, attunement and excellence</li>
            <li>Professionals who hunger for authentic presence</li>
            <li>Creatives, entrepreneurs and trailblazers</li>
          </ul>
        </div>
      </Section>

      <Section tone="bone">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <FadeIn>
              <Eyebrow>What you get</Eyebrow>
              <h2 className="mt-4 text-4xl">The package</h2>
            </FadeIn>
            <ul className="mt-8 space-y-3">
              {youGet.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-relaxed text-ink/85">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-oxblood" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <FadeIn>
              <Eyebrow>What this is not</Eyebrow>
              <h2 className="mt-4 text-4xl">Clear edges</h2>
            </FadeIn>
            <ul className="mt-8 space-y-4">
              {notThis.map((item) => (
                <li key={item} className="border-l-2 border-ink/15 pl-5 text-lg leading-relaxed text-ink/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="paper" className="border-t border-ink/10">
        <FadeIn>
          <Eyebrow>How we begin</Eyebrow>
          <h2 className="mt-4 text-4xl">Three steps</h2>
        </FadeIn>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Free consultation",
              body: "A free 30-minute call to check the fit. Bring the leadership question you keep returning to. No commitment yet.",
            },
            {
              n: "02",
              title: "Agree",
              body: "If we both want to continue, you receive a short coaching agreement: scope, confidentiality, fee and cadence.",
            },
            {
              n: "03",
              title: "Commit",
              body: `The engagement is a ${coaching.sessions}-session package. We carry the themes across sessions instead of restarting each time.`,
            },
          ].map((s) => (
            <li key={s.n} className="bg-bone p-7">
              <span className="text-[11px] font-semibold tracking-[0.28em] text-oxblood">{s.n}</span>
              <h3 className="mt-3 text-2xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/80">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="blush">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <FadeIn>
              <Eyebrow>Price</Eyebrow>
              <h2 className="mt-4 text-4xl">
                {coaching.sessions} × {euro(coaching.pricePerSession)}
              </h2>
            </FadeIn>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-stone">
              {euro(packageTotal)} excl. VAT · {coaching.minutes} min each
            </p>
            <p className="mt-3 font-display text-lg italic text-ink/70">Six sessions. One thread.</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85">
              Sessions are online. Invoices can go to you personally or to your company training budget. Payment by bank
              transfer.
            </p>
          </div>
          <div className="border border-ink/15 bg-paper p-8 text-center">
            <p className="font-display text-3xl">Begin with a conversation</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              A free 30-minute fit check with {site.founder}.
            </p>
            <div className="mt-7">
              <ButtonLink href={site.introBookingUrl} tone="oxblood" external>
                Request a conversation
              </ButtonLink>
            </div>
            <p className="mt-5 text-xs text-ink/55">
              Prefer to write first?{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-2">
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
