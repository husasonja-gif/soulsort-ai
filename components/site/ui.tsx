import Link from "next/link";
import type { ReactNode } from "react";

type Tone = "ink" | "paper" | "outline" | "oxblood";

const tones: Record<Tone, string> = {
  ink: "bg-ink text-bone hover:bg-coal",
  paper: "bg-paper text-ink hover:bg-blush",
  outline: "border border-ink/70 text-ink hover:bg-ink hover:text-bone",
  oxblood: "bg-oxblood text-bone hover:bg-ink",
};

export function ButtonLink({
  href,
  children,
  tone = "ink",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
  external?: boolean;
}) {
  const cls = `inline-flex min-h-11 items-center justify-center px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-200 ${tones[tone]} ${className}`;
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${light ? "text-bone/55" : "text-stone"}`}>
      {children}
    </p>
  );
}

export function Section({
  children,
  tone = "bone",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: "bone" | "paper" | "ink" | "blush" | "hague";
  className?: string;
  id?: string;
}) {
  const bg = {
    bone: "bg-bone text-ink",
    paper: "bg-paper text-ink",
    ink: "bg-ink text-bone",
    blush: "bg-blush text-ink",
    hague: "bg-hague text-bone",
  }[tone];
  return (
    <section id={id} className={`${bg} px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}
