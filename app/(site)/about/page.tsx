import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Eyebrow, Section } from "@/components/site/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${site.founder}`,
  description: `${site.founder} is a trained psychologist (MA Psychology) and Founder & CEO of SoulSort, specialising in corporate power dynamics for leaders and teams.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${site.founder}`,
    description: `${site.founder} is a trained psychologist (MA Psychology) and Founder & CEO of SoulSort, specialising in corporate power dynamics for leaders and teams.`,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Section tone="ink" className="md:py-32">
        <Eyebrow light>About</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl">{site.founder}</h1>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-bone/55">{site.role}</p>
      </Section>

      <Section tone="blush">
        <div className="grid items-start gap-12 md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden md:mx-0">
            <Image
              src="/images/sonja-sefrin-portrait.jpg"
              alt={`${site.founder} portrait`}
              fill
              className="object-cover object-[center_20%]"
              sizes="(min-width: 768px) 340px, 80vw"
              priority
            />
          </div>
          <article className="space-y-6 text-lg leading-relaxed text-ink/90">
            <p>
              Sonja Sefrin is a trained psychologist (MA Psychology) with a decade of experience in some of the most
              powerful financial institutions in the world. Her coaching mixes theory with no-bullshit, corporate cool
              with emotional heat, the overt with the subconscious.
            </p>
            <p>
              She is the Founder and CEO of SoulSort, where she specialises in corporate power dynamics. She works with
              leaders and teams who want to reclaim their power, state their professional desires clearly, air out stale
              dynamics, and find a way back to harmony and acceptance.
            </p>
            <p>
              Her methods are novel, surprising and unusual. A workshop with her feels like a storyline: actors, roles,
              plot-twists and aha!-moments, assembled into a down-to-earth package.
            </p>
          </article>
        </div>
      </Section>

      <Section tone="paper">
        <div className="mx-auto max-w-3xl">
          <Eyebrow>How she works</Eyebrow>
          <h2 className="mt-4 text-4xl">Corporate cool. Emotional heat.</h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              Years inside large institutions taught her how power moves through meetings, promotions, silence and tone.
              Coaching and workshops turn that into practice: spotting power-distance, naming the dynamic, choosing the
              next move.
            </p>
            <p>
              Sessions stay pragmatic. Little jargon. Clearer language for what you want, what you refuse, and how to make
              it land with others in a way that advances your goals.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/executive-coaching" tone="ink">
              Executive coaching
            </ButtonLink>
            <ButtonLink href="/workshops" tone="outline">
              Workshops
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
