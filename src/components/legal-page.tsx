import type { ReactNode } from "react";

import { formatLegalDate, MERCHANT } from "@/lib/legal";

/** Marco común de las páginas legales: título, vigencia e índice. */
export function LegalPage({
  title,
  intro,
  sections,
  children,
}: {
  title: string;
  intro: ReactNode;
  /** Índice: [id del ancla, título]. */
  sections: [string, string][];
  children: ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-[860px] px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-[2.25rem]">
        {title}
      </h1>
      <p className="mt-2 text-[13px] text-muted">
        Vigente desde el {formatLegalDate(MERCHANT.policiesEffectiveDate)}
      </p>
      <div className="mt-5 space-y-3 text-[15px] leading-7 text-ink">{intro}</div>

      <nav
        aria-label="Contenido"
        className="mt-7 rounded-2xl border border-border bg-surface px-5 py-4"
      >
        <p className="text-[13px] font-extrabold text-ink">Contenido</p>
        <ol className="mt-2 grid gap-1.5 text-[14px] sm:grid-cols-2">
          {sections.map(([id, label], index) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-primary underline-offset-2 hover:underline"
              >
                {index + 1}. {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="legal-prose mt-8">{children}</div>
    </article>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-border pt-7 first:border-t-0 first:pt-0">
      <h2 className="text-[1.2rem] font-extrabold tracking-[-0.015em] text-ink sm:text-[1.35rem]">
        {title}
      </h2>
      <div className="mt-3 space-y-3 pb-7 text-[15px] leading-7 text-ink">{children}</div>
    </section>
  );
}
