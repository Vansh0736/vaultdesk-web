/**
 * VaultFilm — the homepage's narrated brand film.
 * Playback only begins after an explicit click, so AI narration never surprises
 * a visitor with sound. Native controls provide keyboard-accessible seeking,
 * volume, fullscreen and captions once the film starts.
 */
import { useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { ClipReveal, MaskText, Reveal } from "./Motion";

type VaultFilmProps = {
  /** CDN URL resolved from the generated video's .asset.json pointer. */
  src: string;
  /** A real frame from the film, shown before playback. */
  poster: string;
  /** WebVTT transcript for deaf and hard-of-hearing visitors. */
  captions: string;
};

export function VaultFilm({ src, poster, captions }: VaultFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  async function startFilm() {
    setHasStarted(true);
    setHasEnded(false);
    try {
      await videoRef.current?.play();
    } catch {
      // If a browser blocks playback, native controls remain available.
      setHasStarted(true);
    }
  }

  return (
    <section aria-labelledby="vault-film-title" className="bg-primary px-5 py-24 text-primary-foreground md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-accent">The VaultDesk film · 00:41</p>
            <MaskText
              as="h2"
              lines={["Intelligence that", "stays yours."]}
              className="font-display text-4xl leading-tight md:text-6xl"
            />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-md text-lg text-accent">
              See a sample litigation workflow: organise matters, check cited answers, prepare drafts and track hearings — all in a private legal workspace.
            </p>
          </Reveal>
        </div>

        <ClipReveal className="relative overflow-hidden rounded-3xl border border-primary-foreground/15 bg-secondary shadow-vault">
          <video
            ref={videoRef}
            className="aspect-video w-full bg-secondary object-cover"
            src={src}
            poster={poster}
            controls={hasStarted}
            playsInline
            preload="metadata"
            onPlay={() => setHasStarted(true)}
            onEnded={() => setHasEnded(true)}
          >
            <track kind="captions" src={captions} srcLang="en" label="English" default />
            Your browser does not support embedded video. You can download the VaultDesk film to watch it.
          </video>

          {/* The cover stays out of the way after the first play. */}
          {!hasStarted || hasEnded ? (
            <button
              type="button"
              onClick={startFilm}
              className="group absolute inset-0 flex items-center justify-center bg-primary/10 transition-colors duration-500 hover:bg-primary/20 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-primary-foreground"
              aria-label={hasEnded ? "Replay the 41-second VaultDesk film with narration" : "Play the 41-second VaultDesk film with narration"}
            >
              <span className="flex h-24 w-24 items-center justify-center rounded-full border border-primary-foreground/40 bg-primary text-primary-foreground shadow-vault transition-transform duration-500 group-hover:scale-105 md:h-28 md:w-28">
                {hasEnded ? <RotateCcw className="h-7 w-7" /> : <Play className="ml-1 h-8 w-8 fill-current" />}
              </span>
              <span className="absolute bottom-6 left-6 rounded-full border border-primary-foreground/20 bg-primary px-4 py-2 text-xs uppercase tracking-[0.2em] text-primary-foreground md:bottom-8 md:left-8">
                {hasEnded ? "Replay film" : "Play with sound"}
              </span>
            </button>
          ) : null}
        </ClipReveal>

      </div>
    </section>
  );
}
