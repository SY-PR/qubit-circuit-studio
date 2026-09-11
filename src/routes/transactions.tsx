import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Calendar, Euro, Paperclip, Tag, Eye, RefreshCw, CheckCircle2, Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { euro, kpis, transactions } from "@/data/mock";

export const Route = createFileRoute("/transactions")({
  head: () => ({
    meta: [
      { title: "Transactions bancaires — Pennylane" },
      {
        name: "description",
        content: "Consultez et justifiez vos transactions bancaires synchronisées automatiquement.",
      },
      { property: "og:title", content: "Transactions bancaires — Pennylane" },
      { property: "og:description", content: "Suivi et justification des transactions bancaires." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TransactionsPage,
});

const filters = [
  { icon: Calendar, label: "09/08/2023 - 09/08/2025", active: true },
  { icon: Euro, label: "Montant" },
  { icon: Paperclip, label: "Justificatif" },
  { icon: Tag, label: "Catégories" },
];

function TransactionsPage() {
  const [tab, setTab] = useState<"tout" | "non">("tout");
  const rows = tab === "tout" ? transactions : transactions.filter((t) => !t.justifiee);

  return (
    <AppShell>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
            <RefreshCw className="size-4" /> Récupérer des transactions
          </button>
          <span className="flex items-center gap-1.5 text-success">
            <CheckCircle2 className="size-4" /> Synchronisés
            <span className="text-muted-foreground">(il y a 32 minutes)</span>
          </span>
        </div>
      </div>

      <div
        className="mt-4 inline-block rounded-xl border border-border bg-card px-5 py-3"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <p className="text-xs text-muted-foreground">Solde</p>
        <p className="mt-1 text-xl font-semibold">{euro(kpis.solde)}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
          <Search className="size-4" /> Rechercher une transaction...
        </span>
        {filters.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm ${
              active
                ? "border-primary/40 bg-accent text-accent-foreground"
                : "border-border bg-card hover:bg-secondary"
            }`}
          >
            <Icon className="size-3.5" /> {label}
          </button>
        ))}
        <button className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:text-foreground">
          Plus
        </button>
        <button className="ml-auto flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm">
          <Eye className="size-3.5" /> Affichage
        </button>
      </div>

      <div className="mt-5 flex gap-6 border-b border-border text-sm">
        {(
          [
            ["tout", "Tout", transactions.length],
            ["non", "Non justifiée", transactions.filter((t) => !t.justifiee).length],
          ] as const
        ).map(([key, label, count]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`-mb-px flex items-center gap-2 border-b-2 pb-2.5 ${
              tab === key
                ? "border-primary font-semibold text-foreground"
                : "border-transparent text-muted-foreground"
            }`}
          >
            {label}
            <span className="rounded bg-secondary px-1.5 py-0.5 text-[11px] font-medium">{count}</span>
          </button>
        ))}
      </div>

      <div
        className="mt-4 overflow-x-auto rounded-xl border border-border bg-card"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-border text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Statut</th>
              <th className="px-4 py-3 text-left font-medium">Libellé</th>
              <th className="px-4 py-3 text-left font-medium">Date</th>
              <th className="px-4 py-3 text-right font-medium">Montant</th>
              <th className="px-4 py-3 text-left font-medium">Tiers</th>
              <th className="px-4 py-3 text-left font-medium">Catégories</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((t) => (
              <tr key={t.id} className="hover:bg-secondary/60">
                <td className="px-4 py-3">
                  <span
                    className={`rounded px-2 py-1 text-xs font-medium ${
                      t.justifiee ? "bg-success/10 text-success" : "bg-accent text-accent-foreground"
                    }`}
                  >
                    {t.justifiee ? "Justifiée" : "Non justifiée"}
                  </span>
                </td>
                <td className="px-4 py-3">{t.libelle}</td>
                <td className="px-4 py-3 text-muted-foreground">{t.date}</td>
                <td
                  className={`px-4 py-3 text-right font-medium ${
                    t.montant < 0 ? "" : "text-success"
                  }`}
                >
                  {t.montant < 0 ? "-" : ""}
                  {euro(Math.abs(t.montant))}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{t.tiers ?? ""}</td>
                <td className="px-4 py-3">
                  <button className="grid size-6 place-items-center rounded border border-dashed border-border text-muted-foreground hover:bg-secondary">
                    <Plus className="size-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">1-{rows.length} sur {rows.length}</p>
    </AppShell>
  );
}
