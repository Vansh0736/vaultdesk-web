/** SiteFooter — dark "ink" footer with nav, offline promise and copyright. */
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-accent">
            Private, fully offline AI for Indian law firms and litigation chambers. Prepare briefs, verify case facts and protect privileged client records.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-2 text-accent">Explore</span>
          <Link to="/">Product</Link>
          <Link to="/security">Security</Link>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-2 text-accent">Company</span>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-accent">© 2026 VaultDesk · v0.1.0 · Zero cloud calls.</p>
      </div>
    </footer>
  );
}
