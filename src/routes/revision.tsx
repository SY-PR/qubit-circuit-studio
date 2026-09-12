import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionLayout } from "@/components/section-panel";
import { SidePanel } from "@/components/side-panel";
import { revisionCycles } from "@/data/compta";

export const Route = createFileRoute("/revision")({
  head: () => ({
    meta: [
      { title: "Révision — Pennylane" },
      {
        name: "description",
        content: "Suivez l'avancement de la révision par cycle comptable et traitez les anomalies.",
      },
      { property: "og:title", content: "Révision — Pennylane" },
      { property: "og:description", content: "Révision par cycle et anomalies à traiter." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RevisionPage,
});

const items = [
  { id: "cycles", label: "Cycles de révision" },
  { id: "anomalies", label: "Anomalies" },
  { id: "lettrage", label: "Lettrage", group: 1 },
  { id: "rapprochement", label: "Rapprochement bancaire", group: 1 },
];

function RevisionPage() {
  const [active, setActive] = useState("cycles");
  const [detail, setDetail] = useState<(typeof revisionCycles)[number] | null>(null);

  return (
    <AppShell>
      <SectionLayout title="Révision" items={items} active={active} onSelect={setActive}>
        <h1 className="text-2xl font-bold tracking-tight">Révision — Exercice 2023-2024</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Cliquez sur un cycle pour ouvrir son détail dans le panneau latéral.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {revisionCycles.map((c) => (
            <button
              key={c.cycle}
              onClick={() => setDetail(c)}
              className="rounded-xl border border-border bg-card p-4 text-left transition-colors hover:bg-secondary/60"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-center gap-2">
                <span className="flex-1 text-sm font-semibold">{c.cycle}</span>
                {c.anomalies === 0 ? (
                  <CheckCircle2 className="size-4 text-success" />
                ) : (
                  <span className="flex items-center gap-1 text-xs font-medium text-destructive">
                    <CircleAlert className="size-3.5" /> {c.anomalies}
                  </span>
                )}
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-secondary">
                <div className="h-1.5 rounded-full bg-primary" style={{ width: `${c.avancement}%` }} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {c.avancement}% révisé · Responsable {c.responsable}
              </p>
            </button>
          ))}
        </div>
      </SectionLayout>

      <SidePanel
        open={detail !== null}
        onClose={() => setDetail(null)}
        title={detail?.cycle ?? ""}
        actions={
          <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            Marquer révisé
          </button>
        }
      >
        {detail && (
          <div className="space-y-4 text-sm">
            <div className="rounded-lg border border-border p-4">
              <p className="text-xs text-muted-foreground">Avancement</p>
              <p className="mt-1 text-2xl font-semibold">{detail.avancement}%</p>
              <div className="mt-3 h-1.5 rounded-full bg-secondary">
                <div className="h-1.5 rounded-full bg-primary" style={{ width: `${detail.avancement}%` }} />
              </div>
            </div>
            <div className="rounded-lg border border-border p-4">
              <p className="text-xs text-muted-foreground">Anomalies détectées</p>
              <p className="mt-1 text-2xl font-semibold">{detail.anomalies}</p>
            </div>
            <label className="block">
              <span className="text-xs text-muted-foreground">Note de révision</span>
              <textarea
                rows={5}
                className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2"
                placeholder="Observations, justificatifs manquants, points à valider avec le client..."
              />
            </label>
          </div>
        )}
      </SidePanel>
    </AppShell>
  );
}
