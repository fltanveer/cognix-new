import Link from "next/link";
import type { Detail } from "@/content/site";

/** Long-form answers on service and industry pages: a heading on the left, plain copy on the right. */
export function DetailSections({ id, title, items }: { id: string; title: string; items: Detail[] }) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="container-x">
        <h2 id={id} className="t-d2 max-w-[18ch]">
          {title}
        </h2>
        <div className="mt-12 border-t border-[var(--line-strong)]">
          {items.map((d) => (
            <div key={d.title} className="grid gap-4 border-b border-[var(--line-strong)] py-8 md:py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
              <h3 className="max-w-[22ch] text-[22px] leading-tight tracking-[-0.02em] md:text-[26px]">{d.title}</h3>
              <div className="max-w-[64ch] space-y-4 text-[17px] leading-[1.65] text-[var(--ink-2)]">
                {d.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {d.link && (
                  <p>
                    <Link href={d.link.href} className="link-u text-[var(--ink)]">
                      {d.link.label}
                    </Link>{" "}
                    →
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
