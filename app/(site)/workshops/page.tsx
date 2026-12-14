import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Eyebrow, Section } from "@/components/site/ui";
import { euro, mailto, site, workshop } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team workshops on corporate power dynamics",
  description: `A ${workshop.minutes}-minute live workshop for teams. Role-play everyday work conversations, then name the power positions you were already playing.`,
  alternates: { canonical: "/workshops" },
};

const beats = [
  {
    n: "01",
    title: "Circle and curiosity",
    body: "The room sits in a circle. A spinner lands in the middle. The mood shifts from meeting mode into searching, playful attention.",
  },
  {
    n: "02",
    title: "Roles with strict rules",
    body: "Pairs step into everyday work scenarios. One person chooses desire or rejection. The other receives a private brief that sets the scenario and the tone of delivery.",
  },
  {
    n: "03",
    title: "Live conversations",
    body: "The exchange happens in front of the group: a request for a new task, a yes-and counter-proposal, a clean no. Some rounds feel amicable. Others heat up. That is the point.",
  },
  {
    n: "04",
    title: "The reveal",
    body: "The tones are renamed as power positions. What felt like personality suddenly looks like structure. The aha lands, then the room reflects and closes with feedback cards.",
  },
];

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
          <Eyebrow light>Team workshops</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[1.02] sm:text-6xl md:text-7xl">
            You know politics. Do you know power?
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-bone/80">
            Corporate life runs on unspoken power exchanges. This workshop makes them felt, then names them, so your team
            has language for what was already happening.
          </p>
        </div>
      </section>

      <Section tone="bone">
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr]">
          <div>
            <Eyebrow>What you get</Eyebrow>
            <h2 className="mt-4 text-4xl">A live storyline</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              Participants practise conversations they already have at work: stepping up, saying no, negotiating a
              promotion, absorbing pressure. Tone is assigned in advance, so the room feels how power-distance changes the
              same request.
            </p>
            <p>
              The method stays with me. What your team leaves with is language for the dynamics, sharper self-advocacy, and
              a shared map of the positions people slip into under stress.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="paper" className="border-t border-ink/10">
        <Eyebrow>How the session moves</Eyebrow>
        <h2 className="mt-4 text-4xl">Ninety minutes. Four beats.</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2">
          {beats.map((b) => (
            <li key={b.n} className="border border-ink/10 bg-bone p-7">
              <span className="text-[11px] font-semibold tracking-[0.28em] text-oxblood">{b.n}</span>
              <h3 className="mt-3 text-2xl">{b.title}</h3>
              <p className="mt-3 text-ink/80 leading-relaxed">{b.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="blush">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <Eyebrow>Investment</Eyebrow>
            <h2 className="mt-4 text-4xl">From {euro(workshop.priceFrom)} excl. VAT</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/85">
              {workshop.minutes} minutes, up to {workshop.maxParticipants} participants, on-site in Amsterdam or online.
              Includes a short intake, facilitation, and a written summary of themes the room surfaced. Travel outside
              Amsterdam is quoted separately.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink/65">
              Amsterdam market reference for a half-day in-company leadership workshop typically starts around €995 to
              €1,400 excl. VAT. This session is shorter and denser; the rate reflects that.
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
                Request a date
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl">Bring the room into the conversation.</h2>
          <p className="mt-5 text-bone/75 leading-relaxed">
            Email {site.email} with team size, location and what you want people to leave able to say out loud.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" tone="paper">
              Contact
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
