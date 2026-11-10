/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Disc3, Film, Heart, Music, Play, Tv, type LucideIcon } from "lucide-react";
import { EmptyState, PageHeader, Row, Spacer } from "@/components/layout";
import { movies, shows, songs, soundtracks, type Fav } from "@/lib/favourites";

const description = "Films, shows and songs that live rent-free in my head.";

export const metadata: Metadata = {
  title: "Favourites",
  description,
};

type Variant = "poster" | "album";
type Category = { label: string; icon: LucideIcon; items: Fav[]; variant: Variant };

const categories: Category[] = [
  { label: "Movies", icon: Film, items: movies, variant: "poster" },
  { label: "Shows", icon: Tv, items: shows, variant: "poster" },
  { label: "Songs", icon: Music, items: songs, variant: "album" },
  { label: "Soundtracks", icon: Disc3, items: soundtracks, variant: "album" },
];

export default function FavouritesPage() {
  const visible = categories.filter((c) => c.items.length > 0);

  return (
    <>
      <PageHeader title="Favourites" description={description} />
      <Spacer />
      {visible.length === 0 ? (
        <Row>
          <EmptyState
            icon={<Heart className="size-5" strokeWidth={1.75} />}
            title="Nothing here yet"
            text="Favourites coming soon."
          />
        </Row>
      ) : (
        visible.map((c, i) => (
          <Fragment key={c.label}>
            {i > 0 && <Spacer />}
            <CategoryBlock category={c} />
          </Fragment>
        ))
      )}
    </>
  );
}

function CategoryBlock({ category: { label, icon: Icon, items, variant } }: { category: Category }) {
  return (
    <>
      <Row innerClassName="flex items-center gap-2.5 py-3">
        <Icon aria-hidden className="size-4 text-muted" strokeWidth={1.9} />
        <h2 className="text-sm font-semibold text-muted">{label}</h2>
        <span className="font-mono text-xs text-subtle">{items.length}</span>
      </Row>
      <Row innerClassName="py-10 sm:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-x-12 sm:gap-y-12">
          {items.map((item) => (
            <FavCard key={item.slug} item={item} variant={variant} />
          ))}
        </div>
      </Row>
    </>
  );
}

/** Art-only card: the title / year / artist appear in an overlay on hover or focus. */
function FavCard({ item, variant }: { item: Fav; variant: Variant }) {
  const poster = variant === "poster";
  const subtitle = poster ? [item.year] : [item.artist, item.from && `from ${item.from}`];
  const lines = subtitle.filter((l): l is string => Boolean(l));

  return (
    <a href={item.href} target="_blank" rel="noreferrer" className="group block min-w-0">
      <span
        className={`relative block overflow-hidden rounded-md border bg-card shadow-md transition-shadow duration-300 group-hover:shadow-lg motion-reduce:transition-none dark:shadow-black/40 ${
          poster ? "aspect-[2/3]" : "aspect-square"
        }`}
      >
        <img
          src={item.image}
          alt={`${item.title} ${poster ? "poster" : "cover"}`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none"
        />

        {/* Hover / focus overlay (always shown on touch screens, which have no hover). */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-0.5 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 pb-4 pt-20 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none [@media(pointer:coarse)]:opacity-100"
        >
          <span className="text-balance text-sm font-semibold leading-snug text-white">{item.title}</span>
          {lines.map((line) => (
            <span key={line} className="text-xs text-white/70">
              {line}
            </span>
          ))}
        </span>

        {poster ? (
          <span
            aria-hidden
            className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-background/85 text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <ArrowUpRight className="size-3.5" />
          </span>
        ) : (
          <span
            aria-hidden
            className="absolute right-2 top-2 flex size-9 -translate-y-1 items-center justify-center rounded-full bg-emerald-500 text-black opacity-0 shadow-lg shadow-black/30 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            <Play className="size-4 translate-x-px fill-current" strokeWidth={0} />
          </span>
        )}
      </span>

      <span className="sr-only">
        {item.title}
        {lines.length > 0 && `, ${lines.join(", ")}`}
      </span>
    </a>
  );
}
