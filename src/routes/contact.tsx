/**
 * Contact page ("/contact").
 * NOTE: the form currently opens the visitor's email app (mailto) addressed to CONTACT_EMAIL.
 * Replace CONTACT_EMAIL with your real address, or wire the form to a database later.
 */
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Motion";
import { Button } from "@/components/ui/button";

const CONTACT_EMAIL = "hello@vaultdesk.in"; // placeholder — change me

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Request a demo — VaultDesk" },
      { name: "description", content: "Request a private demo of VaultDesk for your law firm or chambers." },
      { property: "og:title", content: "Request a demo — VaultDesk" },
      { property: "og:description", content: "Explore local OCR, verified case answers and drafting for your Indian law firm." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", firm: "", email: "", message: "" });
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nFirm: ${form.firm}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("VaultDesk demo request")}&body=${encodeURIComponent(body)}`;
  };
  const field = "w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <main>
      <PageHero eyebrow="Request a demo" lines={["VaultDesk for", "your law firm."]} intro="Tell us about your chamber and the casework you handle. Enquire about a private demonstration of paperbook OCR, verified answers and the Drafting Desk." />
      <section className="px-5 pb-32">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="text-muted-foreground">Email</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-display text-3xl">{CONTACT_EMAIL}</a>
            <p className="mt-10 text-muted-foreground">Based in India · Serving law firms and chambers nationwide.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-3xl bg-secondary p-8">
              <label className="text-sm">Name<input required className={`${field} mt-1`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label className="text-sm">Firm / Chambers<input className={`${field} mt-1`} value={form.firm} onChange={(e) => setForm({ ...form, firm: e.target.value })} /></label>
              <label className="text-sm">Email<input required type="email" className={`${field} mt-1`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              <label className="text-sm">Your litigation workflow<textarea rows={5} className={`${field} mt-1`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
              <Button type="submit" className="mt-2 h-auto rounded-full py-3.5">Request a demo</Button>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
