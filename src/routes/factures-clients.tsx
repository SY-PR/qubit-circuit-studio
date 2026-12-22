import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Calendar, Tag, Send, Users, Eye, ChevronDown, Mail, Info } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { DropZone, SidePanel } from "@/components/side-panel";
import { euro, facturesClients, facturesClientsKpi, type Statut } from "@/data/mock";
import { useDocuments } from "@/components/documents-context";
import { documentTotals, type DocumentKind } from "@/data/documents";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/factures-clients")({
  head: () => ({
    meta: [
      { title: "Factures clients — Pennylane" },
      {
        name: "description",
        content: "Créez, importez et suivez vos factures clients : encaissées, à venir ou en retard.",
      },
      { property: "og:title", content: "Factures clients — Pennylane" },
      { property: "og:description", content: "Suivi des factures clients et des encaissements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FacturesClientsPage,
});

const statutStyle: Record<Statut, string> = {
  Encaissée: "bg-success/10 text-success",
  "À venir": "bg-accent text-accent-foreground",
  "À traiter": "bg-warning/20 text-warning-foreground",
  "En retard": "bg-destructive/10 text-destructive",
};

const tabs = ["Toutes", "À traiter", "À venir", "En retard", "Encaissée"] as const;

function FacturesClientsPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Toutes");
  const [menu, setMenu] = useState(false);
  const [importOpen, setImport_] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [importNotice, setImportNotice] = useState("");
  const [search, setSearch] = useState("");
  const { documents, create, edit, notice } = useDocuments();
  const added = documents.filter(d => d.kind !== "devis").map(d => ({ numero: d.number, client: d.client || "Client à renseigner", emission: d.date, echeance: d.due, montant: documentTotals(d.lines, d.discount).total * (d.kind === "avoir" ? -1 : 1), restant: documentTotals(d.lines, d.discount).total, statut: (d.status === "Brouillon" ? "À traiter" : "À venir") as Statut, document: d }));
  const all = [...added, ...facturesClients];
  const rows = all.filter(f => (tab === "Toutes" || f.statut === tab) && `${f.numero} ${f.client}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <AppShell>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight">Factures clients</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setImport_(true)}
            className="rounded-md border border-border bg-card px-3 py-2 text-sm font-medium hover:bg-secondary"
          >
            Importer des factures
          </button>
          <div className="relative flex">
            <Button onClick={() => create("facture")} className="rounded-r-none">
              + Créer une facture
            </Button>
            <Button
              onClick={() => setMenu((m) => !m)}
              aria-label="Plus d'options"
              size="icon" className="rounded-l-none border-l border-primary-foreground/20"
            >
              <ChevronDown className="size-4" />
            </Button>
            {menu && (
              <div className="absolute right-0 top-11 z-10 w-64 rounded-md border border-border bg-popover py-1 text-sm shadow-lg">
                {([ ["devis", "Créer un devis"], ["avoir", "Créer un avoir"], ["proforma", "Créer un pro forma"] ] as [DocumentKind, string][]).map(
                  ([kind, label]) => (
                    <Button variant="ghost" key={kind} onClick={() => { create(kind); setMenu(false); }} className="w-full justify-start rounded-none px-3">
                      {label}
                    </Button>
                  ),
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {(notice || importNotice) && <p role="status" className="mt-4 rounded-md border border-primary/20 bg-accent p-3 text-sm text-accent-foreground">{importNotice || notice}</p>}

      <div className="mt-4 flex flex-wrap gap-3">
        {[
          ["CA Facturé", facturesClientsKpi.caFacture],
          ["CA encaissé", facturesClientsKpi.caEncaisse],
          ["Factures en retard", facturesClientsKpi.enRetard],
        ].map(([label, value]) => (
          <div
            key={label as string}
            className="rounded-xl border border-border bg-card px-5 py-3"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              {label as string} <Info className="size-3" />
            </p>
            <p className="mt-1 text-lg font-semibold">
              {euro(value as number)} <span className="text-xs text-muted-foreground">HT</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <div className="relative"><Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" /><Input value={search} onChange={e => setSearch(e.target.value)} aria-label="Rechercher une facture" placeholder="Rechercher une facture…" className="bg-card pl-9" /></div>
        <button className="flex items-center gap-1.5 rounded-md border border-primary/40 bg-accent px-3 py-1.5 text-sm text-accent-foreground">
          <Calendar className="size-3.5" /> 09/08/2023 - 09/08/2024
        </button>
        {[
          [Tag, "Statut"],
          [Calendar, "Échéance"],
          [Send, "Envoi"],
          [Users, "Clients"],
        ].map(([Icon, label]) => {
          const I = Icon as typeof Tag;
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

      <div className="mt-5 flex flex-wrap gap-5 border-b border-border text-sm">
        {tabs.map((t) => {
          const count =
            t === "Toutes"
              ? all.length
              : all.filter((f) => f.statut === t).length;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`-mb-px flex items-center gap-2 border-b-2 pb-2.5 ${
                tab === t
                  ? "border-primary font-semibold text-foreground"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              {t}
              <span className="rounded bg-secondary px-1.5 py-0.5 text-[11px] font-medium">{count}</span>
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 overflow-x-auto rounded-xl border border-border bg-card"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <table className="w-full min-w-[860px] text-sm">
          <thead className="border-b border-border text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Statut</th>
              <th className="px-4 py-3 text-left font-medium">Envoi</th>
              <th className="px-4 py-3 text-left font-medium">Émission</th>
              <th className="px-4 py-3 text-left font-medium">Échéance</th>
              <th className="px-4 py-3 text-left font-medium">Client</th>
              <th className="px-4 py-3 text-left font-medium">Numéro</th>
              <th className="px-4 py-3 text-right font-medium">Montant TTC</th>
              <th className="px-4 py-3 text-right font-medium">Restant dû TTC</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((f) => (
              <tr key={f.numero} className="hover:bg-secondary/60">
                <td className="px-4 py-3">
                  <span className={`rounded px-2 py-1 text-xs font-medium ${statutStyle[f.statut]}`}>
                    {f.statut}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  <Mail className="size-4" />
                </td>
                <td className="px-4 py-3">{f.emission}</td>
                <td className="px-4 py-3">{f.echeance}</td>
                <td className="px-4 py-3 font-medium">{f.client}</td>
                <td className="px-4 py-3 text-muted-foreground">{"document" in f ? <Button variant="link" size="sm" onClick={() => edit(f.document)}>{f.numero}{f.document.status === "Brouillon" ? " · Brouillon" : ""}</Button> : f.numero}</td>
                <td className="px-4 py-3 text-right font-medium">{euro(f.montant)}</td>
                <td className="px-4 py-3 text-right">{euro(f.restant)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SidePanel
        open={importOpen}
        onClose={() => setImport_(false)}
        title="Importer des factures"
        actions={
          <>
            <button
              onClick={() => setImport_(false)}
              className="rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary"
            >
              Annuler
            </button>
            <Button disabled={!files.length} onClick={() => { setImportNotice(`${files.length} document(s) ajouté(s) à traiter : ${files.map(f => f.name).join(", ")}`); setFiles([]); setImport_(false); }}>Importer</Button>
          </>
        }
      >
        <DropZone onFilesChange={setFiles} hint="Formats acceptés : PDF, PNG et JPG." />
        <div className="mt-4 rounded-lg border border-primary/30 bg-accent p-4 text-sm text-accent-foreground">
          <p className="font-semibold">Gagnez du temps sur l'import</p>
          <p className="mt-1 text-xs">
            Transfert par e-mail, connexion par API, synchronisation Drive ou Dropbox : Pennylane vous aide à
            rassembler vos factures encore plus rapidement !
          </p>
          <button className="mt-3 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium">
            Paramétrer l'import automatique
          </button>
        </div>
      </SidePanel>
    </AppShell>
  );
}
