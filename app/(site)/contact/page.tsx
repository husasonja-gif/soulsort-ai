import type { Metadata } from "next";
import { FadeIn } from "@/components/site/FadeIn";
import { ButtonLink, Eyebrow, Section } from "@/components/site/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.founder} at SoulSort for executive coaching or a team workshop on corporate power dynamics.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact SoulSort",
    description: `Contact ${site.founder} at SoulSort for executive coaching or a team workshop on corporate power dynamics.`,
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Section tone="ink" className="md:py-32">
        <FadeIn>
          <Eyebrow light>Contact</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-5xl sm:text-6xl">Get in touch.</h1>
        </FadeIn>
        <p className="mt-4 max-w-xl font-display text-xl italic leading-snug text-bone/70">
          Discretion is part of the work.
        </p>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-bone/80">
          Workshops, coaching packages, or a short note about your leadership question. I reply within a few working days.
        </p>
      </Section>

      <Section tone="bone">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Eyebrow>Email</Eyebrow>
            <p className="mt-5 font-display text-3xl sm:text-4xl">
              <a href={`mailto:${site.email}`} className="underline decoration-ink/25 underline-offset-4 hover:decoration-oxblood">
                {site.email}
              </a>
            </p>
            <p className="mt-6 text-ink/75 leading-relaxed">
              Include whether you are writing about a team workshop or 1:1 coaching, and roughly when you want to start.
            </p>
            <div className="mt-8">
              <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent("SoulSort enquiry")}`} tone="oxblood">
                Open email
              </ButtonLink>
            </div>
          </div>
          <div className="border border-ink/10 bg-paper p-8">
            <Eyebrow>Practical</Eyebrow>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink/80">
              <li>{site.city}, the Netherlands · coaching online worldwide</li>
              <li>KvK {site.kvk}</li>
              <li>VAT {site.vat}</li>
              <li>
                Free 30-minute consultation:{" "}
                <a
                  href={site.introBookingUrl}
                  className="underline underline-offset-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  book online
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="paper" className="border-t border-ink/10">
        <div className="mx-auto max-w-2xl">
          <Eyebrow>Further reading</Eyebrow>
          <h2 className="mt-4 text-3xl">Essays</h2>
          <p className="mt-4 text-ink/75 leading-relaxed">
            Occasional writing on power at work is on Substack. One place to start:
          </p>
          <p className="mt-6">
            <a
              href={site.essayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold uppercase tracking-[0.18em] text-oxblood underline underline-offset-4"
            >
              Read the essay
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
