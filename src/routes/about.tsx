/** About page ("/about") — mission, principles and story. */
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { MaskText, Parallax, Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VaultDesk" },
      { name: "description", content: "Offline AI for Indian litigation chambers: private case preparation, source-verified answers and lawyer-controlled drafting." },
      { property: "og:title", content: "About — VaultDesk" },
      { property: "og:description", content: "Built for Indian litigation and privileged client records." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  { t: "Local first", d: "If it can run on your machine, it does. If it can't, we don't ship it." },
  { t: "Cite everything", d: "An answer without a source is an opinion. Ours always point to the page." },
  { t: "Built for India", d: "IST, Indian date formats, CNR numbers and Supreme Court formatting from day one." },
];

function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="About" lines={["AI that respects", "privilege."]} intro="Lawyers hold the most sensitive information in society. Most AI tools ask them to upload it to someone else's server. We think that's backwards." />
      <section className="px-5 pb-24">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
          <Parallax speed={0.3}>
            <div className="grain aspect-square rounded-3xl bg-secondary p-10">
              <p className="font-display text-3xl leading-snug">"The safest data is the data that never travels."</p>
            </div>
          </Parallax>
          <Reveal>
            <p className="text-lg text-muted-foreground">
              Indian litigation teams work through scanned pleadings, annexures and large paperbooks to establish the facts of a matter. VaultDesk brings local OCR, citation-verified Ask and a matter-specific Drafting Desk into one private workspace on your chamber’s machine.
            </p>
            <p className="mt-6 text-lg text-muted-foreground">
              Built for Supreme Court and High Court litigation, VaultDesk helps partners and associates prepare chronologies, check contradictions and export Word drafts. It supports the factual groundwork; lawyers retain control over legal arguments and the final filing.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary px-5 py-32">
        <div className="mx-auto max-w-7xl">
          <MaskText lines={["What we believe."]} className="font-display text-4xl md:text-6xl" />
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1}>
                <h3 className="text-2xl font-medium">{p.t}</h3>
                <p className="mt-3 text-muted-foreground">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
