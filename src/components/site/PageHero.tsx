/** PageHero — shared top banner for inner pages (About, Security, ...). */
import { MaskText, Reveal } from "./Motion";

export function PageHero({ eyebrow, lines, intro }: { eyebrow: string; lines: string[]; intro: string }) {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-40">
      <div className="liquid-blob pointer-events-none absolute -right-40 -top-20 h-[32rem] w-[32rem] opacity-70" />
      <div className="relative mx-auto max-w-7xl">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">{eyebrow}</p>
        <MaskText as="h1" lines={lines} className="font-display text-5xl leading-[1.02] tracking-tight md:text-7xl" />
        <Reveal delay={0.3}><p className="mt-8 max-w-2xl text-lg text-muted-foreground">{intro}</p></Reveal>
      </div>
    </section>
  );
}
