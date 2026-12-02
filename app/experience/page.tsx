import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader, Row, Spacer } from "@/components/layout";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where I've worked, contributed, and learned.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title="Experience" description="Where I've worked, contributed, and learned." />
      <Spacer />
      {experience.map((e) => (
        <Row key={`${e.org}-${e.period}`} innerClassName="py-8">
          <div className="grid gap-3 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <p className="flex items-center gap-2.5 font-mono text-xs text-subtle sm:pt-1.5">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-foreground" />
              {e.context ?? e.period}
            </p>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(260px,340px)]">
              <div>
                <h2 className="text-lg font-medium leading-snug">
                  {e.role}
                  <span className="text-muted"> @ </span>
                  {e.href ? (
                    <a
                      href={e.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-dashed underline-offset-4 transition-colors hover:text-muted"
                    >
                      {e.org}
                    </a>
                  ) : (
                    e.org
                  )}
                </h2>
                <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] size-1 shrink-0 rounded-full bg-subtle" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {e.image && (
                <figure className="experience-photo">
                  <Image
                    className="object-cover"
                    src={e.image}
                    alt={e.imageAlt ?? ""}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                  />
                </figure>
              )}
            </div>
          </div>
        </Row>
      ))}
    </>
  );
}
