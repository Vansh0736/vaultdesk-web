/** ChamberRoles — how each person in a chamber uses VaultDesk (Harvey-style "built for" band). */
import { Reveal } from "./Motion";

const ROLES = [
  { role: "Senior Counsel", body: "Walk into court with a verified List of Dates and every key fact one click from its page." },
  { role: "Associates", body: "Spend hours on argument, not on reading paperbooks — draft from cited facts, not memory." },
  { role: "Clerks & paralegals", body: "Upload, OCR and organise case files, and keep listings and deadlines in one IST calendar." },
];

export function ChamberRoles() {
  return (
    <section aria-label="Who uses VaultDesk" className="border-y border-border px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        {ROLES.map((r, i) => (
          <Reveal key={r.role} delay={i * 0.08}>
            <p className="font-display text-5xl text-accent">0{i + 1}</p>
            <h3 className="mt-4 font-display text-2xl">{r.role}</h3>
            <p className="mt-3 text-muted-foreground">{r.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
