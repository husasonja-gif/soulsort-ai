import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Eyebrow, Section } from "@/components/site/ui";
import { coaching, euro, site, workshop } from "@/lib/site";

export const metadata: Metadata = {
  description: site.tagline,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | Executive coaching and team workshops on power at work`,
    description: site.tagline,
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-ink text-bone">
        <Image
          src="/images/arches-night.jpg"
          alt="Night arches lit from below"
          fill
          priority
          className="object-cover opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-5xl flex-col justify-end px-5 pb-20 pt-32 sm:px-8 md:pb-28">
          <Eyebrow light>SoulSort</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl md:text-7xl">
            Look inside yourself; everything that you want, you already are.
          </h1>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-bone/55">Rumi</p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone/80">
            Most of us enter our careers desiring something. When was the last time you dared to want?
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/executive-coaching" tone="paper">
              Executive coaching
            </ButtonLink>
            <ButtonLink href="/workshops" tone="outline" className="border-bone/50 text-bone hover:bg-bone hover:text-ink">
              Team workshops
            </ButtonLink>
          </div>
        </div>
      </section>

      <Section tone="blush">
        <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden md:mx-0">
            <Image
              src="/images/sonja-sefrin-portrait.jpg"
              alt={`${site.founder}, founder of SoulSort`}
              fill
              className="object-cover object-[center_20%]"
              sizes="(min-width: 768px) 360px, 80vw"
            />
          </div>
          <div>
            <Eyebrow>Meet the founder</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-5xl">{site.founder}</h2>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-stone">{site.role}</p>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink/85">
              <p>
                Sonja Sefrin is a trained psychologist (MA Psychology) with a decade of experience in some of the most
                powerful financial institutions in the world. Her coaching mixes theory with no-bullshit, corporate cool
                with emotional heat, the overt with the subconscious.
              </p>
              <p>
                She specialises in corporate power dynamics. Leaders and teams come to reclaim their power, state
                professional desires clearly, air out stale dynamics, and return to harmony and acceptance.
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink href="/about" tone="ink">
                Full bio
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <Eyebrow light>Two ways to work together</Eyebrow>
        <h2 className="mt-5 max-w-2xl text-4xl sm:text-5xl">Power, named. Desire, voiced. Dynamics, cleared.</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <article className="border border-bone/15 bg-coal/60 p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bone/50">Team workshops</p>
            <h3 className="mt-4 text-3xl">You know politics. Do you know power?</h3>
            <p className="mt-4 text-bone/75 leading-relaxed">
              A {workshop.minutes}-minute live session for teams who want to feel, name and practise the power positions
              that already shape their work. From {euro(workshop.priceFrom)} excl. VAT.
            </p>
            <div className="mt-8">
              <ButtonLink href="/workshops" tone="paper">
                Explore workshops
              </ButtonLink>
            </div>
          </article>
          <article className="border border-bone/15 bg-coal/60 p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bone/50">1:1 coaching</p>
            <h3 className="mt-4 text-3xl">When you take the suit off</h3>
            <p className="mt-4 text-bone/75 leading-relaxed">
              A {coaching.sessions}-session package for leaders who are successful, ambitious and self-made, yet grappling
              with the feeling that something is missing. {euro(coaching.pricePerSession)} per session excl. VAT.
            </p>
            <div className="mt-8">
              <ButtonLink href="/executive-coaching" tone="paper">
                View the package
              </ButtonLink>
            </div>
          </article>
        </div>
      </Section>

      <Section tone="paper">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Start here</Eyebrow>
          <h2 className="mt-5 text-4xl sm:text-5xl">Dare to look under the hood?</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
            Tell me about your team or your leadership question. I reply within a few working days.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" tone="oxblood">
              Contact Sonja
            </ButtonLink>
            <ButtonLink href={`mailto:${site.email}`} tone="outline">
              {site.email}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
