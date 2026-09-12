import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Download, Pencil, Sparkles, TriangleAlert } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionLayout } from "@/components/section-panel";
import { SidePanel } from "@/components/side-panel";
import { bilanActif, bilanPassif, compteResultat, euroFr, sig } from "@/data/compta";

export const Route = createFileRoute("/etats-financiers")({
  head: () => ({
    meta: [
      { title: "États financiers — Pennylane" },
      {
        name: "description",
        content: "Bilan, compte de résultat et soldes intermédiaires de gestion de votre dossier.",
      },
      { property: "og:title", content: "États financiers — Pennylane" },
      { property: "og:description", content: "Bilan, compte de résultat et SIG en temps réel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EtatsFinanciersPage,
});

const items = [
  { id: "bilan", label: "Bilan" },
  { id: "resultat", label: "Compte de résultat" },
  { id: "sig", label: "Soldes Intermédiaires de Gestion" },
  { id: "plaquettes", label: "Plaquettes", external: true },
];

const num = (v: number | null) => (v === null ? "-" : euroFr(v));

function EtatsFinanciersPage() {
  const [active, setActive] = useState("bilan");
  const [panel, setPanel] = useState<null | "postes" | "export">(null);

  const titre =
    active === "bilan"
      ? "Bilan"
      : active === "resultat"
        ? "Compte de résultat"
        : active === "sig"
          ? "Soldes Intermédiaires de Gestion"
          : "Plaquettes";

  return (
    <AppShell>
      <SectionLayout
        title="États financiers"
        items={items}
        active={active}
        onSelect={setActive}
        headerAction={
          <button className="flex w-full items-center justify-between rounded-md border border-border bg-card px-3 py-1.5 text-sm">
            Télécharger <Download className="size-3.5" />
          </button>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight">{titre}</h1>
          {active === "bilan" && (
            <span className="rounded bg-secondary px-2 py-0.5 text-xs font-medium">Provisoire</span>
          )}
          <div className="flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-sm">
            <ChevronLeft className="size-4 text-muted-foreground" />
            Exercice 2023-2024
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
          <div className="ml-auto flex gap-2">
            <button
              onClick={() => setPanel("postes")}
              className="flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm hover:bg-secondary"
            >
              <Pencil className="size-3.5" /> Configurer les postes
            </button>
            <button
              onClick={() => setPanel("export")}
              className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
            >
              <Download className="size-3.5" /> Exporter
            </button>
          </div>
        </div>

        {active === "bilan" && (
          <>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-warning/40 bg-warning/10 px-4 py-2.5 text-sm">
              <TriangleAlert className="size-4 text-warning-foreground" />
              Certains comptes ne sont pas affectés sur l'exercice 2019
              <button className="ml-auto text-primary underline">Configurer</button>
            </div>
            <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
              <Bloc titre="BILAN ACTIF">
                <table className="w-full text-sm">
                  <thead className="text-xs text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium">Postes</th>
                      <th className="px-4 py-2 text-right font-medium">Brut</th>
                      <th className="px-4 py-2 text-right font-medium">Amort. Prov.</th>
                      <th className="px-4 py-2 text-right font-medium">Net</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {bilanActif.map((l) => (
                      <tr key={l.poste} className={l.fort ? "bg-secondary/60 font-medium" : ""}>
                        <td className="px-4 py-2">{l.poste}</td>
                        <td className="px-4 py-2 text-right">{num(l.brut)}</td>
                        <td className="px-4 py-2 text-right">{num(l.amort)}</td>
                        <td className="px-4 py-2 text-right">
                          {l.brut === null ? "-" : euroFr(l.brut - (l.amort ?? 0))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Bloc>
              <Bloc titre="BILAN PASSIF">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-border">
                    {bilanPassif.map((l) => (
                      <tr key={l.poste} className={l.fort ? "bg-secondary/60 font-medium" : ""}>
                        <td className="px-4 py-2">{l.poste}</td>
                        <td className="px-4 py-2 text-right">{num(l.valeur)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Bloc>
            </div>
          </>
        )}

        {active === "resultat" && (
          <Bloc titre="" className="mt-4">
            <table className="w-full text-sm">
              <thead className="border-b border-border text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Poste</th>
                  <th className="px-4 py-2 text-right font-medium">01/10/2023 - 30/09/2024</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {compteResultat.map((l) => (
                  <tr
                    key={l.poste}
                    className={l.total ? "bg-secondary font-semibold" : l.fort ? "font-medium" : ""}
                  >
                    <td className="px-4 py-2">{l.poste}</td>
                    <td className="px-4 py-2 text-right">{num(l.valeur)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Bloc>
        )}

        {active === "sig" && (
          <Bloc titre="" className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="border-b border-border text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Poste</th>
                  <th className="px-4 py-2 text-right font-medium">31/12/2024</th>
                  <th className="px-4 py-2 text-right font-medium">CA</th>
                  <th className="px-4 py-2 text-right font-medium">31/12/2023</th>
                  <th className="px-4 py-2 text-right font-medium">CA</th>
                  <th className="px-4 py-2 text-right font-medium">Variation (€)</th>
                  <th className="px-4 py-2 text-right font-medium">Variation (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sig.map((l) => (
                  <tr key={l.poste} className={l.fort ? "bg-secondary/70 font-semibold" : ""}>
                    <td className="px-4 py-2">{l.poste}</td>
                    <td className="px-4 py-2 text-right">{l.n.toLocaleString("fr-FR")}</td>
                    <td className="px-4 py-2 text-right text-muted-foreground">{l.caN}</td>
                    <td className="px-4 py-2 text-right">{l.n1.toLocaleString("fr-FR")}</td>
                    <td className="px-4 py-2 text-right text-muted-foreground">{l.caN1}</td>
                    <td className="px-4 py-2 text-right">{l.variation.toLocaleString("fr-FR")}</td>
                    <td
                      className={`px-4 py-2 text-right ${
                        l.variationPct.startsWith("-") ? "text-destructive" : "text-success"
                      }`}
                    >
                      {l.variationPct}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Bloc>
        )}

        {active === "plaquettes" && (
          <Bloc titre="" className="mt-4 p-10 text-center">
            <Sparkles className="mx-auto size-6 text-primary" />
            <p className="mt-3 text-base font-semibold">Aucune plaquette générée</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Générez une plaquette de présentation à partir des comptes de l'exercice.
            </p>
            <button className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              Générer une plaquette
            </button>
          </Bloc>
        )}
      </SectionLayout>

      <SidePanel
        open={panel !== null}
        onClose={() => setPanel(null)}
        title={panel === "export" ? "Exporter les états financiers" : "Configurer les postes"}
        actions={
          <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            Enregistrer
          </button>
        }
      >
        {panel === "export" ? (
          <div className="space-y-3 text-sm">
            {["Format PDF", "Format Excel (xlsx)", "Format CSV", "FEC (fichier des écritures comptables)"].map(
              (f) => (
                <label key={f} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <input type="radio" name="format" className="accent-[var(--primary)]" />
                  {f}
                </label>
              ),
            )}
          </div>
        ) : (
          <div className="space-y-3 text-sm">
            <p className="text-muted-foreground">
              Choisissez les postes affichés et leur regroupement dans les états.
            </p>
            {["Immobilisations incorporelles", "Immobilisations corporelles", "Créances clients", "Trésorerie"].map(
              (p) => (
                <label key={p} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <input type="checkbox" defaultChecked className="accent-[var(--primary)]" />
                  {p}
                </label>
              ),
            )}
          </div>
        )}
      </SidePanel>
    </AppShell>
  );
}

function Bloc({
  titre,
  children,
  className = "",
}: {
  titre: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-border bg-card ${className}`}
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      {titre && (
        <p className="border-b border-border bg-secondary/60 px-4 py-2.5 text-sm font-semibold">{titre}</p>
      )}
      {children}
    </div>
  );
}
