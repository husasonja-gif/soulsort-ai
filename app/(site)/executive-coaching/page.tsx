import type { Metadata } from "next";
import { ButtonLink, Eyebrow, Section } from "@/components/site/ui";
import { coaching, euro, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "1:1 executive coaching",
  description: `A ${coaching.sessions}-session executive coaching package with ${site.founder}. Confidential sessions on power, desire and the self behind the title.`,
  alternates: { canonical: "/executive-coaching" },
};

const packageTotal = coaching.sessions * coaching.pricePerSession;

const youGet = [
  "Confidential 1:1 sessions online",
  "Goal sharpening and concrete next moves",
  "A clear read on the power dynamics you are in",
  "Space to say what the suit does not allow",
  "No conflicting commercial interests in your outcomes",
];

const notThis = [
  "Directive consulting belongs with an advisor.",
  "If you need clinical mental healthcare, I will say so and point you elsewhere.",
  "There is no free discovery track. We start with the package.",
];

export default function ExecutiveCoachingPage() {
  return (
    <>
      <Section tone="ink" className="md:py-32">
        <Eyebrow light>1:1 executive coaching</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl md:text-7xl">
          You are successful, ambitious, self-made. But what happens when you take the suit off?
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone/80">
          Coaching gives you structure to examine power, desire and leadership as practice, off the stage of performance.
        </p>
      </Section>

      <Section tone="bone">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Eyebrow>What you get</Eyebrow>
            <h2 className="mt-4 text-4xl">The package</h2>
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
            <Eyebrow>What this is not</Eyebrow>
            <h2 className="mt-4 text-4xl">Clear edges</h2>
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
        <Eyebrow>How we begin</Eyebrow>
        <h2 className="mt-4 text-4xl">Three steps</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Book",
              body: `Choose a first session in the calendar. ${coaching.minutes} minutes online. Bring the leadership question you keep returning to.`,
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
            <Eyebrow>Investment</Eyebrow>
            <h2 className="mt-4 text-4xl">
              {coaching.sessions} × {euro(coaching.pricePerSession)}
            </h2>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-stone">
              {euro(packageTotal)} excl. VAT · {coaching.minutes} min each
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85">
              Sessions are online. Invoices can go to you personally or to your company training budget. Payment by bank
              transfer.
            </p>
          </div>
          <div className="border border-ink/15 bg-paper p-8 text-center">
            <p className="font-display text-3xl">Book session one</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Opens the calendar for a {coaching.minutes}-minute online session with {site.founder}.
            </p>
            <div className="mt-7">
              <ButtonLink href={site.bookingUrl} tone="oxblood" external>
                Open calendar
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
