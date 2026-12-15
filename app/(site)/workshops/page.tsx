import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/site/FadeIn";
import { ButtonLink, Eyebrow, Section } from "@/components/site/ui";
import { euro, mailto, site, workshop } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team workshops on corporate power dynamics",
  description: `A ${workshop.minutes}-minute live workshop for teams in Amsterdam. Spot power dynamics, practise boundaries and desires, and leave with language for what was already happening.`,
  alternates: { canonical: "/workshops" },
  openGraph: {
    title: "Team workshops on corporate power dynamics",
    description: `A ${workshop.minutes}-minute live workshop for teams in Amsterdam. Spot power dynamics, practise boundaries and desires, and leave with language for what was already happening.`,
    url: "/workshops",
  },
};

export default function WorkshopsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-bone">
        <Image
          src="/images/stone-steps-sea.jpg"
          alt="Stone steps cut into a cliff above the sea"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative mx-auto max-w-5xl px-5 py-28 sm:px-8 md:py-36">
          <FadeIn>
            <Eyebrow light>Team workshops</Eyebrow>
            <h1 className="mt-5 max-w-3xl text-5xl leading-[1.02] sm:text-6xl md:text-7xl">
              You know politics. Do you know power?
            </h1>
          </FadeIn>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-bone/80">
            Corporate life runs on unspoken power exchanges. What happens when power is{" "}
            <em className="accent-italic">laid bare</em>?
          </p>
        </div>
      </section>

      <Section tone="bone">
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr]">
          <div>
            <FadeIn>
              <Eyebrow>What you get</Eyebrow>
              <h2 className="mt-4 text-4xl">Welcome to the circle</h2>
            </FadeIn>
          </div>
          <div className="space-y-8 text-lg leading-relaxed text-ink/85">
            <p>
              This is an exploration of where we carry power and where we do not - in relation to our teams, leaders and
              company cultures.
            </p>
            <div>
              <h3 className="font-display text-2xl text-ink">Demystify it.</h3>
              <p className="mt-3">
                Pragmatically learn to spot a power dynamic, how it can shift, when it gets into imbalance, and how
                everybody responds.
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl text-ink">Get comfortable.</h3>
              <p className="mt-3">
                Practice ways to voice your boundaries, desires, and comebacks and get immediate feedback on how it lands.
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl text-ink">Accept where you are powerless.</h3>
              <p className="mt-3">
                You can&apos;t win every battle, but you can start to enjoy the game. Learn ways to top from the bottom,
                self-soothe and even enjoy the setbacks.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="blush">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <FadeIn>
              <Eyebrow>Price</Eyebrow>
              <h2 className="mt-4 text-4xl">From {euro(workshop.priceFrom)} excl. VAT</h2>
            </FadeIn>
            <p className="mt-3 font-display text-lg italic text-ink/70">
              Limited to {workshop.maxParticipants} in the room.
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/85">
              {workshop.minutes} minutes, up to {workshop.maxParticipants} participants, on-site in Amsterdam. Includes a
              short intake, facilitation, and a written summary of surfaced themes. Travel outside Amsterdam is quoted
              separately.
            </p>
          </div>
          <div className="border border-ink/15 bg-paper p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone">Best for</p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink/85">
              <li>Leadership teams and high-trust squads</li>
              <li>Offsites that want real heat, with a clear purpose</li>
              <li>Groups stuck in politics they struggle to name</li>
            </ul>
            <div className="mt-7">
              <ButtonLink href={mailto("Workshop enquiry")} tone="ink">
                Request a conversation
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <h2 className="text-4xl">Bring the room into the conversation.</h2>
          </FadeIn>
          <p className="mt-5 text-bone/75 leading-relaxed">
            Email {site.email} with team size, location and what you want people to leave able to say out loud.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" tone="paper">
              Contact Sonja
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
