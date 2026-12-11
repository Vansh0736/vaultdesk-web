/**
 * Home / landing page ("/").
 * Sections, top to bottom:
 *  1. Hero          — mask‑revealed headline + interactive 3D vault (VaultScene)
 *  Product overview — concise four-part introduction for Indian law firms
 *  2. Film          — narrated brand film showing the sample dashboard (VaultFilm)
 *  Platform tabs — interactive module tour (PlatformTabs)
 *  Chamber roles — who in the chamber uses it (ChamberRoles)
 *  3. Workflow      — sticky parallax: Matters → Upload/OCR → Ask → Draft → Track
 *  4. Features grid — every module in VaultDesk
 *  5. Drafting Desk — clip‑reveal product mock
 *  6. Privacy band  — dark section with offline stats
 *  7. FAQ + CTA
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, BookOpenCheck, CalendarClock, FileSearch, FileText, FolderLock, Gavel, Bell, ShieldCheck, ScanText, Cpu, WifiOff, HardDrive } from "lucide-react";
import { VaultSceneLazy } from "@/components/site/VaultSceneLazy";
import { VaultFilm } from "@/components/site/VaultFilm";
import { ProductOverview } from "@/components/site/ProductOverview";
import { PlatformTabs } from "@/components/site/PlatformTabs";
import { ChamberRoles } from "@/components/site/ChamberRoles";
// CDN pointers written by `lovable-assets`; `.url` is the hosted file's address.
import filmAsset from "@/assets/vaultdesk-legal-film.mp4.asset.json";
import filmPoster from "@/assets/vaultdesk-film-poster.png.asset.json";
import { ClipReveal, MaskText, Parallax, Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VaultDesk — Offline AI for Indian law firms" },
      { name: "description", content: "Organise matters, OCR case files, ask with verified citations and draft Supreme Court‑ready documents — fully offline on your own Mac." },
      { property: "og:title", content: "VaultDesk — Offline AI for Indian law firms" },
      { property: "og:description", content: "Private brief preparation for Indian litigation chambers: local OCR, verified page quotes and Supreme Court .docx export." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/* ---------- Content data (edit copy here) ---------- */
const STEPS = [
  { n: "01", title: "Organise matters", body: "Keep each client matter together — pleadings, annexures, notes, hearings and drafts in a private workspace." },
  { n: "02", title: "Upload & OCR", body: "Bring in scanned pleadings and paperbooks. Local OCR makes the case record searchable without uploading it to external servers." },
  { n: "03", title: "Ask, with citations", body: "Streaming answers where every claim links to the exact page — and quotes are verified against the source." },
  { n: "04", title: "Draft the deliverable", body: "Fact Sheets, List of Dates, Contradiction Matrix and Factual Replies, exported to .docx." },
  { n: "05", title: "Track the court", body: "Hearings, deadlines and reminders in IST — so nothing slips between listings." },
];

const FEATURES = [
  { icon: FolderLock, title: "Projects", body: "Client matters, isolated and organised." },
  { icon: ScanText, title: "OCR & ingestion", body: "Search scanned pleadings and paperbooks with local Apple Vision OCR." },
  { icon: FileSearch, title: "Citation-verified Ask", body: "Find case facts in your uploaded files, with exact page quotes to check." },
  { icon: FileText, title: "Drafting Desk", body: "Build chronologies, compare contradictions and pin verbatim quotes to drafts." },
  { icon: BookOpenCheck, title: "Supreme Court export", body: ".docx formatted to Circular F.No.01/Judl./2020." },
  { icon: Gavel, title: "Case Tracker", body: "CNR‑based hearing tracking per matter." },
  { icon: CalendarClock, title: "Calendar", body: "Deadlines and listings in IST, Indian date formats." },
  { icon: Bell, title: "Notifications", body: "In‑app reminders, never pushed to a server." },
  { icon: ShieldCheck, title: "Admin & audit", body: "Manage chamber users, matter access and local audit records." },
];

const FAQ = [
  { q: "Does any data leave my machine?", a: "No. Your pleadings, questions and drafts are processed locally. VaultDesk runs its AI and OCR on your chamber’s machine, with no cloud calls or telemetry." },
  { q: "What hardware does my chamber need?", a: "An Apple Silicon Mac with 32–64 GB unified memory is recommended. Core workflows also run on Linux; Apple Vision OCR is available on macOS." },
  { q: "Is it built for Indian practice?", a: "Yes — IST timezone, Indian date formats, CNR numbers, en‑IN OCR and Supreme Court‑formatted .docx export are built in." },
  { q: "Can I verify the AI's answers?", a: "Every answer carries citations to page‑level sources, and quoted passages are checked against the original text before you see them." },
];

function Index() {
  return (
    <main className="overflow-x-clip bg-background text-foreground">
      <Hero />
      <ProductOverview />
      <VaultFilm
        src={filmAsset.url}
        poster={filmPoster.url}
        captions="/vaultdesk-film-captions.vtt"
      />
      <PlatformTabs />
      <ChamberRoles />
      <Workflow />
      <Features />
      <DraftingDesk />
      <PrivacyBand />
      <Faq />
      <Cta />
    </main>
  );
}

/* 1. HERO — headline (left) + 3D vault (right), both drift apart on scroll */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <section ref={ref} className="grain relative min-h-screen overflow-hidden px-5 pt-28">
      <div className="liquid-blob pointer-events-none absolute -left-40 top-20 h-[36rem] w-[36rem] opacity-80" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
        <motion.div style={{ y: textY, opacity: fade }}>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs text-muted-foreground">
            <WifiOff className="h-3.5 w-3.5" /> 100% offline · v0.1.0
          </p>
          <MaskText as="h1" lines={["Your firm's", "casework,", "kept private."]} className="font-display text-5xl leading-[1.02] tracking-tight md:text-7xl" />
          <Reveal delay={0.4}>
            <p className="mt-8 max-w-lg text-lg text-muted-foreground">
              VaultDesk is offline, citation-verified AI for Indian law firms and litigation chambers. Turn scanned paperbooks into searchable case facts, verified answers and draft documents — without sending privileged client records to the cloud.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-primary-foreground shadow-vault">
                Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/security" className="inline-flex items-center rounded-full border border-foreground/20 px-7 py-3.5">How it stays private</Link>
            </div>
          </Reveal>
        </motion.div>
        <motion.div style={{ scale: sceneScale }} className="h-[460px] md:h-[620px]">
          <VaultSceneLazy />
        </motion.div>
      </div>
    </section>
  );
}

/* 3. WORKFLOW — sticky title on the left, steps scroll past on the right */
function Workflow() {
  return (
    <section className="px-5 py-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">The workflow</p>
          <MaskText lines={["From case file", "to courtroom,", "without the cloud."]} className="font-display text-4xl leading-tight md:text-6xl" />
        </div>
        <div className="flex flex-col gap-6">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <div className="group rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-secondary hover:shadow-vault">
                <span className="font-display text-5xl text-accent transition-colors group-hover:text-foreground">{s.n}</span>
                <h3 className="mt-4 text-2xl font-medium">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4. FEATURES — 3D tilt cards (CSS perspective on hover) */
function Features() {
  return (
    <section className="bg-secondary px-5 py-32">
      <div className="mx-auto max-w-7xl">
        <MaskText lines={["Built for litigation.", "From brief to filing."]} className="font-display text-4xl md:text-6xl" />
        <div className="mt-16 grid gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-3xl border border-border bg-background p-8 transition-transform duration-500 [transform-style:preserve-3d] hover:[transform:rotateX(6deg)_rotateY(-8deg)_translateZ(20px)]">
                <f.icon className="h-8 w-8" strokeWidth={1.4} />
                <h3 className="mt-6 text-xl font-medium">{f.title}</h3>
                <p className="mt-2 text-muted-foreground">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5. DRAFTING DESK — mock product window that un‑masks on scroll */
function DraftingDesk() {
  return (
    <section className="px-5 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
          <MaskText lines={["The Drafting Desk."]} className="font-display text-4xl md:text-6xl" />
          <Reveal><p className="text-lg text-muted-foreground">From paperbook to Word skeleton: build a verified List of Dates, identify contradictions, pin source quotes and export a Supreme Court-formatted .docx. Your lawyers retain control over the legal arguments.</p></Reveal>
        </div>
        <ClipReveal className="overflow-hidden rounded-3xl bg-primary p-3 shadow-vault md:p-5">
          <div className="grid gap-3 rounded-2xl bg-background p-4 md:grid-cols-[220px_1fr_280px] md:p-6">
            {/* Sidebar */}
            <div className="hidden flex-col gap-2 text-sm md:flex">
              {["Fact Sheet", "List of Dates", "Contradiction Matrix", "Factual Replies", "Pinned from Ask"].map((t, i) => (
                <div key={t} className={`rounded-lg px-3 py-2 ${i === 1 ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{t}</div>
              ))}
            </div>
            {/* Document */}
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">List of Dates · Civil Appeal</p>
              {[["12.03.2019", "Agreement to sell executed between parties."], ["04.11.2020", "Legal notice issued by appellant."], ["18.01.2021", "Suit filed before Ld. Civil Judge."], ["27.07.2023", "Impugned judgment passed by High Court."]].map(([d, e]) => (
                <div key={d} className="mt-4 grid grid-cols-[110px_1fr] gap-4 border-t border-border pt-4 text-sm">
                  <span className="font-medium">{d}</span><span className="text-muted-foreground">{e} <span className="rounded bg-secondary px-1.5 text-xs">p. 14</span></span>
                </div>
              ))}
            </div>
            {/* Ask panel */}
            <div className="flex flex-col gap-3 rounded-xl bg-secondary p-4 text-sm">
              <p className="font-medium">Ask</p>
              <div className="rounded-lg bg-background p-3 text-muted-foreground">When was the legal notice served?</div>
              <div className="rounded-lg bg-primary p-3 text-primary-foreground">Served on 04.11.2020 <span className="text-accent">[Annex P‑3, p. 14]</span> · quote verified ✓</div>
              <button className="mt-auto rounded-lg border border-foreground/20 py-2">Pin to draft</button>
            </div>
          </div>
        </ClipReveal>
      </div>
    </section>
  );
}

/* 6. PRIVACY BAND — dark section with parallax stats */
function PrivacyBand() {
  const stats = [
    { icon: WifiOff, k: "0", v: "cloud calls, ever" },
    { icon: HardDrive, k: "1", v: "machine. Your machine." },
    { icon: Cpu, k: "32–64 GB", v: "Apple Silicon recommended" },
  ];
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-32 text-primary-foreground">
      <Parallax speed={0.6} className="pointer-events-none absolute -right-20 top-0 font-display text-[22rem] leading-none text-primary-foreground/5">
        0
      </Parallax>
      <div className="relative mx-auto max-w-7xl">
        <MaskText lines={["Privilege isn't a feature.", "It's the architecture."]} className="font-display text-4xl md:text-6xl" />
        <div className="mt-20 grid gap-10 md:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.v} delay={i * 0.1}>
              <s.icon className="h-6 w-6 text-accent" strokeWidth={1.4} />
              <p className="mt-6 font-display text-6xl">{s.k}</p>
              <p className="mt-2 text-accent">{s.v}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7a. FAQ — native <details> accordion */
function Faq() {
  return (
    <section className="bg-secondary px-5 py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <MaskText lines={["Questions,", "answered."]} className="font-display text-4xl md:text-6xl" />
        <div>
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-border py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                {f.q}<span className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7b. CTA */
function Cta() {
  return (
    <section className="relative overflow-hidden px-5 py-40 text-center">
      <div className="liquid-blob pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2" />
      <div className="relative">
        <MaskText lines={["See VaultDesk", "with your chamber."]} className="font-display text-5xl md:text-7xl" />
        <Reveal delay={0.3}>
          <Link to="/contact" className="mt-12 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-primary-foreground shadow-vault">
            Request a demo <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
