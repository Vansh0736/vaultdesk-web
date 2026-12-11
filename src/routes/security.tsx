/** Security page ("/security") — how VaultDesk enforces offline operation. */
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/security")({
  head: () => ({
    meta: [
      { title: "Security — VaultDesk" },
      { name: "description", content: "Keep privileged client records within your Indian law firm with local AI, on-device OCR, isolated matters and audit trails." },
      { property: "og:title", content: "Security — VaultDesk" },
      { property: "og:description", content: "Offline by architecture, not by policy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SecurityPage,
});

const CONTROLS = [
  { t: "Offline model libraries", d: "AI models run locally, keeping questions about pleadings and case facts on your chamber’s own machine." },
  { t: "No telemetry", d: "Client records and usage are not sent to external analytics services." },
  { t: "Local case processing", d: "Inference stays on the local appliance; client questions and answers are not sent to cloud AI providers." },
  { t: "On‑device OCR & embeddings", d: "Apple Vision OCR and Neural Engine embeddings keep documents inside the Mac's own silicon." },
  { t: "Audit trails", d: "Local audit records help your chamber review user activity and access to client matters." },
  { t: "Verified citations", d: "Quoted text is checked against the source before an answer is shown — reducing hallucination risk." },
];

function SecurityPage() {
  return (
    <main>
      <PageHero eyebrow="Security" lines={["Offline by", "architecture."]} intro="Privileged pleadings, case facts and draft documents stay on your chamber’s local appliance. No external AI service receives your client records." />
      <section className="px-5 pb-32">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CONTROLS.map((c, i) => (
            <Reveal key={c.t} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-3xl border border-border bg-secondary p-8">
                <span className="font-display text-3xl text-accent">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-medium">{c.t}</h3>
                <p className="mt-2 text-muted-foreground">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
