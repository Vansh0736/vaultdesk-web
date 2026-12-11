/**
 * VaultSceneLazy — client‑only wrapper so Three.js is never imported on the server.
 * Shows a soft liquid blob while the 3D bundle loads.
 */
import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const VaultScene = lazy(() => import("./VaultScene"));

export function VaultSceneLazy() {
  const fallback = <div className="liquid-blob h-full w-full" />;
  return (
    <ClientOnly fallback={fallback}>
      <Suspense fallback={fallback}><VaultScene /></Suspense>
    </ClientOnly>
  );
}
