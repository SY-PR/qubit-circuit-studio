import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, Upload } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionLayout } from "@/components/section-panel";
import { DropZone, SidePanel } from "@/components/side-panel";
import { documentsClient } from "@/data/compta";

export const Route = createFileRoute("/dossier-client")({
  head: () => ({
    meta: [
      { title: "Dossier du client — Pennylane" },
      {
        name: "description",
        content: "Centralisez les documents juridiques, contrats et pièces comptables du client.",
      },
      { property: "og:title", content: "Dossier du client — Pennylane" },
      { property: "og:description", content: "Documents juridiques, contrats et pièces du client." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DossierClientPage,
});

const items = [
  { id: "tous", label: "Tous les documents" },
  { id: "Juridique", label: "Juridique" },
  { id: "Contrats", label: "Contrats" },
  { id: "Banque", label: "Banque" },
  { id: "Fiscal", label: "Fiscal" },
];

function DossierClientPage() {
  const [active, setActive] = useState("tous");
  const [panel, setPanel] = useState(false);
  const rows = active === "tous" ? documentsClient : documentsClient.filter((d) => d.categorie === active);

  return (
    <AppShell>
      <SectionLayout title="Dossier du client" items={items} active={active} onSelect={setActive}>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight">Dossier du client</h1>
          <button
            onClick={() => setPanel(true)}
            className="ml-auto flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
          >
            <Upload className="size-4" /> Ajouter un document
          </button>
        </div>

        <div
          className="mt-4 overflow-x-auto rounded-xl border border-border bg-card"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b border-border text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Document</th>
                <th className="px-4 py-3 text-left font-medium">Catégorie</th>
                <th className="px-4 py-3 text-left font-medium">Mise à jour</th>
                <th className="px-4 py-3 text-right font-medium">Taille</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((d) => (
                <tr key={d.nom} className="hover:bg-secondary/60">
                  <td className="flex items-center gap-2 px-4 py-3 font-medium">
                    <FileText className="size-4 text-primary" /> {d.nom}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded bg-secondary px-2 py-0.5 text-xs">{d.categorie}</span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{d.maj}</td>
                  <td className="px-4 py-3 text-right text-muted-foreground">{d.taille}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionLayout>

      <SidePanel
        open={panel}
        onClose={() => setPanel(false)}
        title="Ajouter un document"
        actions={
          <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            Enregistrer
          </button>
        }
      >
        <DropZone hint="Vous pouvez également utiliser le bouton « Ajouter ». Formats acceptés : .PDF, .PNG ou .JPG." />
      </SidePanel>
    </AppShell>
  );
}
