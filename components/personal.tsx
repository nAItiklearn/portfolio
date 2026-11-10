"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/* ───────────── Draggable stickers (from the old site) ───────────── */

const stickers = [
  // Sits on the banner's bottom-right corner; banner is 16:9 of the column width (max 1000px)
  {
    src: "/stickers/charizard.webp",
    alt: "Charizard",
    className:
      "right-1 w-16 sm:-right-6 sm:w-20 md:w-24 rotate-12 top-[calc((min(100vw,1000px)-22px)*0.5-2rem)] sm:top-[calc((min(100vw,1000px)-22px)*0.4167-3rem)]",
  },
];

/** Place inside a `relative` wrapper; stickers can be dragged anywhere inside it. */
export function Stickers() {
  const bounds = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<string[]>(stickers.map((s) => s.src));

  return (
    <div ref={bounds} className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <div className="absolute inset-y-0 left-1/2 w-full max-w-[1000px] -translate-x-1/2">
      {stickers.map((s) => (
        <motion.img
          key={s.src}
          src={s.src}
          alt={s.alt}
          title="Drag me"
          draggable={false}
          drag
          dragConstraints={bounds}
          dragElastic={0.15}
          dragMomentum={false}
          onPointerDown={() => setOrder((o) => [...o.filter((x) => x !== s.src), s.src])}
          whileHover={{ scale: 1.08, rotate: 0 }}
          whileDrag={{ scale: 1.15, cursor: "grabbing" }}
          style={{ zIndex: order.indexOf(s.src) + 1 }}
          className={cn(
            "pointer-events-auto absolute h-auto cursor-grab touch-none select-none drop-shadow-[0_3px_6px_rgba(0,0,0,0.25)]",
            s.className,
          )}
        />
      ))}
      </div>
    </div>
  );
}

/* ───────────────────── Live local time ───────────────────── */

const timeFmt = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}

export function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => timeFmt.format(new Date()),
    () => null,
  );
  return (
    <span className="inline-flex items-center gap-1.5 tabular-nums">
      <span aria-hidden>🕐</span>
      {time ?? "--:--"} in Lucknow
    </span>
  );
}

/* ───────────────────── Copy email button ───────────────────── */

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-11 items-center gap-2 rounded-full border bg-background px-5 text-[15px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-card"
    >
      {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
    </button>
  );
}

/* ───────────────────── Back to top ───────────────────── */

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-subtle transition-colors hover:text-foreground"
    >
      Back to top
      <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}


/* ───────────── Profile card with ◐ toggle (pfp ⇄ real photo) ───────────── */

export function ProfileCard({
  name,
  role,
  location,
  pfp,
  photo,
  song,
}: {
  name: string;
  role: string;
  location: string;
  pfp: string;
  photo: string;
  song?: { trackId: string; title: string; artist: string };
}) {
  const [real, setReal] = useState(false);
  const { host: songHost, open: songOpen, playing, loading, toggle } = useThemeSong(song?.trackId ?? "");

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
      <button
        type="button"
        onClick={() => setReal((r) => !r)}
        aria-label={real ? "Show avatar" : "Show real photo"}
        className="relative size-28 shrink-0 self-start rounded-[1.4rem] border bg-card p-1 shadow-sm ring-1 ring-black/5 [perspective:600px] sm:size-36 dark:ring-white/5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={real ? "photo" : "pfp"}
            src={real ? photo : pfp}
            alt={real ? name : `${name}'s avatar`}
            draggable={false}
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="size-full rounded-2xl border object-cover object-top"
          />
        </AnimatePresence>
      </button>

      <div>
        <button
          type="button"
          onClick={() => setReal((r) => !r)}
          // Warm the cache on intent so the first flip is instant
          onPointerEnter={() => {
            new Image().src = photo;
          }}
          aria-pressed={real}
          aria-label={real ? "Show avatar" : "Show real photo"}
          title={real ? "Back to avatar" : "See the real me"}
          className="-ml-1 flex size-7 items-center justify-center rounded-full text-lg leading-none text-foreground transition-colors hover:bg-card"
        >
          <motion.span
            aria-hidden
            animate={{ rotate: real ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="block"
          >
            ◐
          </motion.span>
        </button>
        <div className="mt-1 flex items-center gap-3">
          <h1 className="font-serif text-5xl leading-none tracking-tight">{name}</h1>
          {song && (
            <PlayButton
              playing={playing}
              loading={loading}
              onClick={toggle}
              label={`${song.title} by ${song.artist}`}
            />
          )}
        </div>
        <p className="mt-3 text-lg font-medium tracking-[0.08em] text-muted sm:text-xl">{role}</p>
        <p className="mt-1.5 text-sm text-subtle">{location}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted">
          <span className="inline-flex items-center gap-2 rounded-full border bg-card px-2.5 py-1">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Open to collaborate
          </span>
          <LocalTime />
        </div>
        {song && (
          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity,margin] duration-300",
              songOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-subtle">
                {playing && <Equalizer />}
                {playing ? "Now playing" : "Paused"} · {song.title} — {song.artist}
              </p>
              <div className="w-full max-w-sm overflow-hidden rounded-xl">
                <div ref={songHost} />
              </div>
              {/* Spotify limits logged-out (esp. mobile) embeds to previews — offer the full track */}
              <a
                href={`https://open.spotify.com/track/${song.trackId}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-foreground"
              >
                Open in Spotify <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────── Banner video (muted loop) ───────────── */

/** Silent looping banner clip. Pauses off-screen and for reduced-motion users. */
export function BannerVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => {
      if (visible && !reduce.matches && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(v);
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden
      tabIndex={-1}
      className={className}
    />
  );
}

/* ───────────── Theme song (Spotify iFrame API) ───────────── */

type SpotifyController = {
  play: () => void;
  togglePlay: () => void;
  pause: () => void;
  addListener: (ev: string, cb: (e: { data: { isPaused: boolean; isBuffering?: boolean } }) => void) => void;
};
type SpotifyIFrameAPI = {
  createController: (
    el: HTMLElement,
    opts: { uri: string; width?: string | number; height?: number },
    cb: (c: SpotifyController) => void,
  ) => void;
};

let apiPromise: Promise<SpotifyIFrameAPI> | null = null;
function loadSpotifyApi() {
  if (!apiPromise)
    apiPromise = new Promise((resolve) => {
      const w = window as unknown as { onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void };
      w.onSpotifyIframeApiReady = resolve;
      const sc = document.createElement("script");
      sc.src = "https://open.spotify.com/embed/iframe-api/v1";
      sc.async = true;
      document.body.appendChild(sc);
    });
  return apiPromise;
}

export function useThemeSong(trackId: string) {
  const host = useRef<HTMLDivElement>(null);
  const ctrl = useRef<SpotifyController | null>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    setOpen(true);
    if (ctrl.current) {
      ctrl.current.togglePlay();
      return;
    }
    setLoading(true);
    const api = await loadSpotifyApi();
    if (!host.current) return;
    api.createController(host.current, { uri: `spotify:track:${trackId}`, width: "100%", height: 80 }, (c) => {
      ctrl.current = c;
      c.addListener("playback_update", (e) => {
        setPlaying(!e.data.isPaused);
        setLoading(false);
      });
      c.addListener("ready", () => c.play());
    });
  };

  return { host, open, playing, loading, toggle };
}

export function PlayButton({
  playing,
  loading,
  onClick,
  label,
}: {
  playing: boolean;
  loading: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={playing}
      aria-label={playing ? `Pause ${label}` : `Play ${label}`}
      title={playing ? "Pause" : `Play ${label}`}
      className="group relative inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
    >
      {playing ? (
        <Pause className="size-4 fill-current" />
      ) : (
        <Play className={cn("size-4 translate-x-px fill-current", loading && "animate-pulse")} />
      )}
      {playing && (
        <span aria-hidden className="absolute -inset-1 animate-ping rounded-full border border-foreground/30 motion-reduce:animate-none" />
      )}
    </button>
  );
}

export function Equalizer() {
  return (
    <span aria-hidden className="inline-flex h-3 items-end gap-[2px]">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-sm bg-emerald-500 motion-safe:animate-[eq_0.9s_ease-in-out_infinite]"
          style={{ height: "100%", animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}
