/** A concise, law-firm-focused overview before the longer product film. */
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, FileText, FolderLock, BookOpenCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Motion";

const CAPABILITIES = [
  {
    icon: FolderLock,
    title: "Organise matters",
    body: "Keep pleadings, annexures and case notes together in a private workspace for each client matter.",
  },
  {
    icon: BookOpenCheck,
    title: "Ask with verified citations",
    body: "Get answers from your case files with exact page references and source-checked quotes.",
  },
  {
    icon: FileText,
    title: "Prepare drafts",
    body: "Build Fact Sheets, Lists of Dates and contradiction matrices, then export Supreme Court-formatted Word drafts.",
  },
  {
    icon: CalendarClock,
    title: "Track hearings",
    body: "Keep court listings, filing deadlines and reminders connected to the matter in an IST calendar.",
  },
];

export function ProductOverview() {
  return (
    <section aria-labelledby="product-overview-title" className="border-y border-border bg-secondary px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">VaultDesk for Indian law firms</p>
              <h2 id="product-overview-title" className="font-display text-3xl leading-tight md:text-4xl">One workspace. Every stage of a matter.</h2>
              <p className="mt-4 text-muted-foreground">From the first brief to the next hearing — your casework stays on your chamber’s machine.</p>
            </div>
            <Button asChild variant="link" className="h-auto p-0 text-foreground">
              <Link to="/contact">Request a demo <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </Reveal>
        {/* Unframed columns keep the overview short and easy to scan. */}
        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 0.06}>
              <div className="border-t border-border pt-6">
                <capability.icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg font-medium">{capability.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{capability.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}