import { ArrowUpRight, Award, BadgeCheck, FileText, GraduationCap, ShieldCheck, type LucideIcon } from "lucide-react";
import { publicationKindLabel, type Publication } from "@/lib/types";
import { Reveal, SectionHeading } from "./ui";

const icons: Record<Publication["kind"], LucideIcon> = {
  paper: FileText,
  ip: ShieldCheck,
  thesis: GraduationCap,
  certification: BadgeCheck,
  award: Award,
};

/** Short badge text; the long label stays in the admin. */
const badge = (kind: Publication["kind"]) => (kind === "ip" ? "HKI" : publicationKindLabel(kind));

export function Publications({ publications, index }: { publications: Publication[]; index: string }) {
  if (publications.length === 0) return null;
  return (
    <section id="publications" className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:py-24">
      <SectionHeading index={index} eyebrow="Papers · HKI · Certifications" title="Research & Credentials" />

      <ul className="grid gap-5 md:grid-cols-2">
        {publications.map((item, i) => {
          const Icon = icons[item.kind];
          const meta = [item.issuer, item.year].filter(Boolean).join(" · ");
          return (
            <li key={`${i}-${item.title}`}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-lift">
                {item.image && (
                  <div className="aspect-[16/9] overflow-hidden border-b border-line bg-surface-2">
                    {/* eslint-disable-next-line @next/next/no-img-element -- admin-managed image, already compressed on upload */}
                    <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-brand-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-strong">
                    <Icon size={13} /> {badge(item.kind)}
                  </span>
                  <h3 className="mt-4 text-lg leading-snug font-bold text-ink">{item.title}</h3>
                  {meta && <p className="mt-1.5 text-sm font-semibold text-ink/80">{meta}</p>}
                  {item.authors && <p className="mt-1 text-sm text-muted">{item.authors}</p>}
                  {item.description && <p className="mt-4 text-sm leading-relaxed text-muted">{item.description}</p>}
                  {(item.identifier || item.url) && (
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                      {item.identifier ? (
                        <span className="min-w-0 truncate font-mono text-[11px] text-muted">{item.identifier}</span>
                      ) : (
                        <span />
                      )}
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-strong underline-offset-4 hover:underline"
                        >
                          View <ArrowUpRight size={15} />
                          <span className="sr-only">{item.title}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
