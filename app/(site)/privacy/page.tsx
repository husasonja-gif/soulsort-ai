import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, Section } from "@/components/site/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How SoulSort handles personal data for coaching and workshop enquiries.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <Section tone="bone">
      <article className="mx-auto max-w-3xl">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-4 text-5xl">Privacy</h1>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">Updated 14 December 2026</p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-ink/85">
          <section>
            <h2 className="font-display text-2xl text-ink">Who I am</h2>
            <p className="mt-3">
              This website is operated by {site.founder} ({site.name}), an independent self-employed professional based in
              the Netherlands (KvK {site.kvk}
              {site.vat ? `; VAT ${site.vat}` : ""}). I am the data controller for enquiries and client administration
              described here.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">What I collect</h2>
            <p className="mt-3">I collect information you send me when you:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Email {site.email}</li>
              <li>Book a session through the online calendar</li>
              <li>Correspond about a workshop or coaching engagement</li>
            </ul>
            <p className="mt-3">
              Session notes for coaching clients are kept manually, off this website, and used only to support the work.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Why</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Consent: when you email or book to start a conversation</li>
              <li>Contract and legitimate interest: to schedule, invoice and deliver coaching or workshops</li>
              <li>Legal obligation: where Dutch record-keeping rules require it</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Sharing</h2>
            <p className="mt-3">
              I do not sell personal data. I use trusted tools for email, scheduling and website hosting. Providers may
              only process data to deliver their service.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Your rights</h2>
            <p className="mt-3">
              Under the GDPR you may request access, correction, erasure, restriction, portability, or lodge a complaint
              with the Autoriteit Persoonsgegevens. Contact {site.email}.
            </p>
          </section>

          <p className="pt-4">
            <Link href="/" className="text-sm font-semibold uppercase tracking-[0.18em] text-oxblood underline underline-offset-4">
              Back to home
            </Link>
          </p>
        </div>
      </article>
    </Section>
  );
}
