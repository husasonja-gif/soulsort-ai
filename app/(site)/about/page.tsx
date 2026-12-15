import type { Metadata } from "next";
import { FadeIn } from "@/components/site/FadeIn";
import { PortraitFrame } from "@/components/site/PortraitFrame";
import { ButtonLink, Eyebrow, Section } from "@/components/site/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${site.founder}`,
  description: `${site.founder} is a trained psychologist (MA Psychology), specialising in corporate power dynamics for leaders and teams.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${site.founder}`,
    description: `${site.founder} is a trained psychologist (MA Psychology), specialising in corporate power dynamics for leaders and teams.`,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Section tone="ink" className="md:py-32">
        <FadeIn>
          <Eyebrow light>About</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl">{site.founder}</h1>
        </FadeIn>
      </Section>

      <Section tone="blush">
        <div className="grid items-start gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <PortraitFrame
            src="/images/sonja-sefrin-about.jpg"
            alt={`${site.founder} portrait`}
            caption={site.founder}
            quote="Corporate cool. Emotional heat."
            graded
            priority
            sizes="(min-width: 768px) 340px, 80vw"
          />
          <article className="space-y-6 pt-2 text-lg leading-relaxed text-ink/90 md:pt-6">
            <p>
              Sonja Sefrin is a trained psychologist (MA Psychology) with a decade of experience in some of the most
              powerful financial institutions in the world. Her coaching mixes theory with no-bullshit, corporate cool
              with emotional heat, the overt with the subconscious.
            </p>
            <p>
              She specialises in corporate power dynamics. She works with leaders and teams who want to reclaim their
              power, state their professional desires clearly, air out stale dynamics, and find a way back to harmony and
              acceptance.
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
          <FadeIn>
            <Eyebrow>How she works</Eyebrow>
            <h2 className="mt-4 text-4xl">Corporate cool. Emotional heat.</h2>
          </FadeIn>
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
              Begin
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
