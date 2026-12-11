/**
 * PlatformTabs — Harvey-style interactive product tour.
 * Visitors pick a module on the left; a sample screen for it appears on the right.
 * All names and cases shown are made-up sample data.
 */
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpenCheck, CalendarClock, FileText, FolderLock } from "lucide-react";
import { MaskText, Reveal } from "./Motion";

/* Each tab: label, one-line pitch, and the rows of the sample screen. */
const TABS = [
  {
    id: "matters", icon: FolderLock, label: "Matters",
    pitch: "Every client matter in its own private workspace — pleadings, annexures, notes and hearings together.",
    screen: { title: "Matters · 4 active", rows: [["Sharma v. Union of India", "Civil Appeal · 212 pages"], ["M/s Kapoor Traders v. State Bank", "Writ Petition · 96 pages"], ["Re: Estate of R. Iyer", "Probate · 58 pages"], ["Mehta v. Mehta", "Transfer Petition · 41 pages"]] },
  },
  {
    id: "ask", icon: BookOpenCheck, label: "Ask",
    pitch: "Ask questions of the record. Every answer cites the exact page, and quotes are checked against the source.",
    screen: { title: "Ask · Sharma v. Union of India", rows: [["Q", "When was possession handed over?"], ["A", "On 15.06.2019, per the possession letter [Annex P-5, p. 31]."], ["✓", "Quote verified against source text"]] },
  },
  {
    id: "draft", icon: FileText, label: "Drafting Desk",
    pitch: "Build Fact Sheets, Lists of Dates and contradiction matrices, then export Supreme Court-formatted .docx.",
    screen: { title: "List of Dates · export ready", rows: [["12.03.2019", "Agreement to sell executed · p. 14"], ["15.06.2019", "Possession handed over · p. 31"], ["04.11.2020", "Legal notice issued · p. 44"], ["Export", "SC format · F.No.01/Judl./2020 · .docx"]] },
  },
  {
    id: "track", icon: CalendarClock, label: "Case Tracker",
    pitch: "Hearings, filing deadlines and reminders in IST, linked to each matter by CNR number.",
    screen: { title: "This week · IST", rows: [["Mon 10:30", "Sharma v. UoI — Court 4, Item 12"], ["Wed 23:59", "Rejoinder due — Kapoor Traders"], ["Fri 14:00", "Mehta v. Mehta — mention"]] },
  },
] as const;

export function PlatformTabs() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("matters");
  const tab = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <section aria-labelledby="platform-title" className="px-5 py-32">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">The platform</p>
        <MaskText lines={["One chamber.", "Four instruments."]} className="font-display text-4xl leading-tight md:text-6xl" />
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Tab list */}
          <div role="tablist" aria-label="VaultDesk modules" className="flex flex-col">
            {TABS.map((t) => {
              const on = t.id === active;
              return (
                <button key={t.id} role="tab" aria-selected={on} onClick={() => setActive(t.id)}
                  className={`border-t border-border py-6 text-left transition-colors ${on ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  <span className="flex items-center gap-3 font-display text-2xl md:text-3xl">
                    <t.icon aria-hidden="true" className="h-5 w-5 shrink-0" strokeWidth={1.5} />{t.label}
                  </span>
                  {/* Only the selected tab expands to show its description */}
                  <AnimatePresence initial={false}>
                    {on ? (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pt-3 text-base text-muted-foreground">{t.pitch}</motion.p>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
          {/* Sample screen for the selected tab */}
          <Reveal>
            <div role="tabpanel" className="rounded-3xl bg-primary p-3 shadow-vault md:p-5">
              <div className="min-h-[340px] rounded-2xl bg-background p-6">
                <AnimatePresence mode="wait">
                  <motion.div key={tab.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">{tab.screen.title}</p>
                    {tab.screen.rows.map(([a, b]) => (
                      <div key={a + b} className="mt-4 grid grid-cols-[minmax(0,110px)_minmax(0,1fr)] gap-4 border-t border-border pt-4 text-sm">
                        <span className="font-medium">{a}</span><span className="text-muted-foreground">{b}</span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
