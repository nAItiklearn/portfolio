import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/** Full-width row with dashed rule, content constrained to the centered column. */
export function Row({
  children,
  className,
  innerClassName,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
}) {
  return (
    <div id={id} className={cn("border-b border-dashed scroll-mt-16", className)}>
      <div className={cn("mx-auto max-w-[1000px] border-x border-dashed px-5 sm:px-6", innerClassName)}>
        {children}
      </div>
    </div>
  );
}

/** Hatched spacer band between sections. */
export function Spacer() {
  return (
    <div aria-hidden className="band-hatch h-6 border-b border-dashed">
      <div className="mx-auto h-full max-w-[1000px] border-x border-dashed" />
    </div>
  );
}

export function SectionTitle({
  children,
  index,
  aside,
  right,
}: {
  children: React.ReactNode;
  /** Small mono number shown before the title, e.g. "01" */
  index?: string;
  aside?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <Row innerClassName="flex flex-wrap items-center justify-between gap-3 py-3">
      <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-[2.6rem]">
        {index && <SectionIndex value={index} />}
        {children}
        {aside && <span className="ml-3 align-middle font-mono text-[11px] text-subtle">{aside}</span>}
      </h2>
      {right}
    </Row>
  );
}

export function SectionIndex({ value }: { value: string }) {
  return <span className="mr-3 align-top font-mono text-xs tracking-wider text-subtle">{value}</span>;
}

/** Header used on inner pages (Projects, Experience, Blogs, Clicks). */
export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <>
      <Row innerClassName="py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" /> Home
        </Link>
      </Row>
      <Spacer />
      <Row innerClassName="py-8">
        <h1 className="font-serif text-5xl leading-none tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-3 text-muted">{description}</p>
      </Row>
    </>
  );
}

/** Minimal empty state for sections the owner will fill later. */
export function EmptyState({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
      <div className="flex size-12 items-center justify-center rounded-xl border border-dashed text-subtle">{icon}</div>
      <p className="font-serif text-2xl">{title}</p>
      <p className="max-w-sm text-sm text-muted">{text}</p>
    </div>
  );
}
