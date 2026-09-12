import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, FileCheck2, Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionLayout } from "@/components/section-panel";
import { SidePanel } from "@/components/side-panel";
import { declarations } from "@/data/compta";

export const Route = createFileRoute("/fiscalite")({
  head: () => ({
    meta: [
      { title: "Fiscalité — Pennylane" },
      {
        name: "description",
        content: "Déclarations de TVA, IS, CVAE et liasse fiscale suivies depuis un seul écran.",
      },
      { property: "og:title", content: "Fiscalité — Pennylane" },
      { property: "og:description", content: "TVA, IS, CVAE et liasse fiscale." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FiscalitePage,
});

function FiscalitePage() {
  const [active, setActive] = useState("tva-remboursement");
  const [panel, setPanel] = useState(false);
  const label = declarations.find((d) => d.id === active)?.label ?? "";

  return (
    <AppShell>
      <SectionLayout title="Fiscalité" items={declarations} active={active} onSelect={setActive}>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight">
            {active === "tva-remboursement" ? "Demande de remboursement de TVA (3519)" : label}
          </h1>
          <div className="flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-sm">
            <ChevronLeft className="size-4 text-muted-foreground" />
            Exercice 2023-2024
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
          <button
            onClick={() => setPanel(true)}
            className="ml-auto flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
          >
            <Plus className="size-4" /> Nouvelle déclaration
          </button>
        </div>

        <div
          className="mt-6 grid place-items-center rounded-xl border border-border bg-card px-6 py-20 text-center"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <FileCheck2 className="size-8 text-primary" />
          <p className="mt-4 text-base font-semibold">Aucune demande de remboursement</p>
          <p className="mt-1 text-sm text-muted-foreground">Créer votre première demande de remboursement</p>
          <button
            onClick={() => setPanel(true)}
            className="mt-4 flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-secondary"
          >
            <Plus className="size-4" /> Nouvelle déclaration
          </button>
        </div>
      </SectionLayout>

      <SidePanel
        open={panel}
        onClose={() => setPanel(false)}
        title="Nouvelle déclaration"
        actions={
          <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            Enregistrer
          </button>
        }
      >
        <div className="space-y-4 text-sm">
          <label className="block">
            <span className="text-xs text-muted-foreground">Type de déclaration</span>
            <select className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2">
              {declarations.map((d) => (
                <option key={d.id}>{d.label}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs text-muted-foreground">Période</span>
            <input
              className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2"
              defaultValue="01/08/2024 - 31/08/2024"
            />
          </label>
          <label className="block">
            <span className="text-xs text-muted-foreground">Montant demandé (€)</span>
            <input className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2" placeholder="0,00" />
          </label>
          <label className="flex items-center gap-3 rounded-lg border border-border p-3">
            <input type="checkbox" className="accent-[var(--primary)]" />
            Télétransmettre à la DGFiP dès validation
          </label>
        </div>
      </SidePanel>
    </AppShell>
  );
}
