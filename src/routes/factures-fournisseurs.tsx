import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Calendar, Users, Percent, FileInput, Euro, Eye } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { DropZone, SidePanel } from "@/components/side-panel";
import { euro, facturesFournisseurs } from "@/data/mock";

export const Route = createFileRoute("/factures-fournisseurs")({
  head: () => ({
    meta: [
      { title: "Factures fournisseurs — Pennylane" },
      {
        name: "description",
        content: "Importez et validez vos factures fournisseurs pré-traitées automatiquement.",
      },
      { property: "og:title", content: "Factures fournisseurs — Pennylane" },
      { property: "og:description", content: "Saisie et validation des factures fournisseurs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FacturesFournisseursPage,
});

const statutStyle = {
  "Pré-traitée": "bg-accent text-accent-foreground",
  "À traiter": "bg-warning/20 text-warning-foreground",
  Validée: "bg-success/10 text-success",
} as const;

const sousMenu = {
  Factures: ["Factures fournisseurs", "Factures clients"],
  Banque: ["Transactions", "Rapprochement bancaire"],
  Écritures: ["Journaux", "Saisie en masse"],
  "Imports/Exports": ["Imports", "Exports"],
};

function FacturesFournisseursPage() {
  const [exercice] = useState("Exercice 2023-2024");
  const [importOpen, setImportOpen] = useState(false);

  return (
    <AppShell>
      <div className="flex gap-6">
        <aside className="hidden w-56 shrink-0 lg:block">
          <p className="text-lg font-semibold">Saisie</p>
          <button className="mt-3 flex w-full items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
            <Search className="size-4" /> Recherche d'écritures
          </button>
          <button className="mt-2 rounded-md border border-primary/40 bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground">
            Nouvelle saisie
          </button>
          {Object.entries(sousMenu).map(([section, items]) => (
            <div key={section} className="mt-5 border-t border-border pt-4">
              <p className="text-xs font-semibold text-muted-foreground">{section}</p>
              {items.map((i) => (
                <p
                  key={i}
                  className={`mt-1 rounded-md px-2 py-1.5 text-sm ${
                    i === "Factures fournisseurs"
                      ? "bg-accent font-medium text-accent-foreground"
                      : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {i}
                </p>
              ))}
            </div>
          ))}
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight">Factures fournisseurs</h1>
              <span className="rounded-md border border-primary/40 bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                {exercice}
              </span>
            </div>
            <button
              onClick={() => setImportOpen(true)}
              className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Importer des factures
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
              <Search className="size-4" /> Fichier/Tiers/Numéro...
            </span>
            {[
              [Calendar, "Émission"],
              [Users, "Fournisseurs"],
              [Percent, "TVA"],
              [FileInput, "Source"],
              [Euro, "Montant"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof Calendar;
              return (
                <button
                  key={label as string}
                  className="flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm hover:bg-secondary"
                >
                  <I className="size-3.5" /> {label as string}
                </button>
              );
            })}
            <button className="ml-auto flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm">
              <Eye className="size-3.5" /> Affichage
            </button>
          </div>

          <div
            className="mt-4 overflow-x-auto rounded-xl border border-border bg-card"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <table className="w-full min-w-[820px] text-sm">
              <thead className="border-b border-border text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Statut</th>
                  <th className="px-4 py-3 text-left font-medium">Émission</th>
                  <th className="px-4 py-3 text-left font-medium">Tiers</th>
                  <th className="px-4 py-3 text-left font-medium">N° de facture</th>
                  <th className="px-4 py-3 text-left font-medium">N° de compte</th>
                  <th className="px-4 py-3 text-left font-medium">Taux TVA</th>
                  <th className="px-4 py-3 text-right font-medium">Montant</th>
                  <th className="px-4 py-3 text-left font-medium">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {facturesFournisseurs.map((f) => (
                  <tr key={f.numero} className="hover:bg-secondary/60">
                    <td className="px-4 py-3">
                      <span className={`rounded px-2 py-1 text-xs font-medium ${statutStyle[f.statut]}`}>
                        {f.statut}
                      </span>
                    </td>
                    <td className="px-4 py-3">{f.emission}</td>
                    <td className="px-4 py-3 font-medium">{f.tiers}</td>
                    <td className="px-4 py-3 text-muted-foreground">{f.numero}</td>
                    <td className="px-4 py-3 text-muted-foreground">{f.compte}</td>
                    <td className="px-4 py-3">{f.tauxTva}</td>
                    <td className="px-4 py-3 text-right font-medium">{euro(f.montant)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{f.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <SidePanel
        open={importOpen}
        onClose={() => setImportOpen(false)}
        title="Importer des factures fournisseurs"
        actions={
          <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            Enregistrer
          </button>
        }
      >
        <DropZone hint="Formats acceptés : .PDF, .PNG ou .JPG. Les factures sont pré-traitées automatiquement." />
      </SidePanel>
    </AppShell>
  );
}
