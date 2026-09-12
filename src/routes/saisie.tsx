import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Upload } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionLayout } from "@/components/section-panel";
import { DropZone, SidePanel } from "@/components/side-panel";
import { ecritures, euroFr } from "@/data/compta";

export const Route = createFileRoute("/saisie")({
  head: () => ({
    meta: [
      { title: "Saisie — Pennylane" },
      {
        name: "description",
        content: "Saisissez et importez vos écritures comptables par journal, pièce et compte.",
      },
      { property: "og:title", content: "Saisie — Pennylane" },
      { property: "og:description", content: "Écritures comptables par journal et pièce." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SaisiePage,
});

const items = [
  { id: "achats", label: "Journal des achats" },
  { id: "ventes", label: "Journal des ventes" },
  { id: "banque", label: "Journal de banque" },
  { id: "od", label: "Opérations diverses", group: 1 },
  { id: "import", label: "Import FEC", group: 1 },
];

function SaisiePage() {
  const [active, setActive] = useState("achats");
  const [panel, setPanel] = useState<null | "ecriture" | "import">(null);

  const rows =
    active === "banque"
      ? ecritures.filter((e) => e.journal === "BQ")
      : active === "achats"
        ? ecritures.filter((e) => e.journal === "AC")
        : ecritures;

  const totalDebit = rows.reduce((s, e) => s + e.debit, 0);
  const totalCredit = rows.reduce((s, e) => s + e.credit, 0);

  return (
    <AppShell>
      <SectionLayout title="Saisie" items={items} active={active} onSelect={setActive}>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight">Saisie des écritures</h1>
          <div className="ml-auto flex gap-2">
            <button
              onClick={() => setPanel("import")}
              className="flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 text-sm hover:bg-secondary"
            >
              <Upload className="size-4" /> Importer
            </button>
            <button
              onClick={() => setPanel("ecriture")}
              className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
            >
              <Plus className="size-4" /> Nouvelle écriture
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
          <Search className="size-4" /> Rechercher une écriture, un compte, une pièce...
        </div>

        <div
          className="mt-4 overflow-x-auto rounded-xl border border-border bg-card"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <table className="w-full min-w-[760px] text-sm">
            <thead className="border-b border-border text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Date</th>
                <th className="px-4 py-3 text-left font-medium">Journal</th>
                <th className="px-4 py-3 text-left font-medium">Pièce</th>
                <th className="px-4 py-3 text-left font-medium">Libellé</th>
                <th className="px-4 py-3 text-left font-medium">Compte</th>
                <th className="px-4 py-3 text-right font-medium">Débit</th>
                <th className="px-4 py-3 text-right font-medium">Crédit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((e, i) => (
                <tr key={`${e.piece}-${i}`} className="hover:bg-secondary/60">
                  <td className="px-4 py-3">{e.date}</td>
                  <td className="px-4 py-3">
                    <span className="rounded bg-secondary px-2 py-0.5 text-xs font-medium">{e.journal}</span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{e.piece}</td>
                  <td className="px-4 py-3 font-medium">{e.libelle}</td>
                  <td className="px-4 py-3 text-muted-foreground">{e.compte}</td>
                  <td className="px-4 py-3 text-right">{e.debit ? euroFr(e.debit) : "-"}</td>
                  <td className="px-4 py-3 text-right">{e.credit ? euroFr(e.credit) : "-"}</td>
                </tr>
              ))}
              <tr className="bg-secondary/70 font-semibold">
                <td className="px-4 py-3" colSpan={5}>
                  Total
                </td>
                <td className="px-4 py-3 text-right">{euroFr(totalDebit)}</td>
                <td className="px-4 py-3 text-right">{euroFr(totalCredit)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </SectionLayout>

      <SidePanel
        open={panel !== null}
        onClose={() => setPanel(null)}
        title={panel === "import" ? "Importer des écritures" : "Nouvelle écriture"}
        actions={
          <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            Enregistrer
          </button>
        }
      >
        {panel === "import" ? (
          <DropZone hint="Formats acceptés : .FEC, .CSV ou .XLSX. L'import est contrôlé avant intégration." />
        ) : (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs text-muted-foreground">Date</span>
                <input className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2" defaultValue="13/08/2024" />
              </label>
              <label className="block">
                <span className="text-xs text-muted-foreground">Journal</span>
                <select className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2">
                  <option>AC - Achats</option>
                  <option>VE - Ventes</option>
                  <option>BQ - Banque</option>
                  <option>OD - Opérations diverses</option>
                </select>
              </label>
            </div>
            <label className="block">
              <span className="text-xs text-muted-foreground">Libellé</span>
              <input className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2" placeholder="Libellé de l'écriture" />
            </label>
            <div className="grid grid-cols-3 gap-3">
              <label className="block">
                <span className="text-xs text-muted-foreground">Compte</span>
                <input className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2" placeholder="606300" />
              </label>
              <label className="block">
                <span className="text-xs text-muted-foreground">Débit</span>
                <input className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2" placeholder="0,00" />
              </label>
              <label className="block">
                <span className="text-xs text-muted-foreground">Crédit</span>
                <input className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2" placeholder="0,00" />
              </label>
            </div>
          </div>
        )}
      </SidePanel>
    </AppShell>
  );
}
