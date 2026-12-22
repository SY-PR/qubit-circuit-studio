import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, FileText, Plus, Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDocuments } from "@/components/documents-context";
import { documentTotals } from "@/data/documents";
import { euro } from "@/data/mock";

export const Route = createFileRoute("/devis")({
  head: () => ({ meta: [{ title: "Devis — Pennylane" }, { name: "description", content: "Préparez vos devis, vérifiez leur détail et convertissez-les en factures." }, { property: "og:title", content: "Devis — Pennylane" }, { property: "og:description", content: "Création et suivi des devis commerciaux." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: DevisPage,
});
function DevisPage() {
  const { documents, create, edit, convert, notice } = useDocuments();
  const [tab, setTab] = useState("Tous");
  const [search, setSearch] = useState("");
  const quotes = documents.filter(d => d.kind === "devis");
  const rows = quotes.filter(d => (tab === "Tous" || d.status === tab) && `${d.client} ${d.number}`.toLowerCase().includes(search.toLowerCase()));
  return <AppShell>
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-bold">Devis</h1><p className="mt-1 text-sm text-muted-foreground">{quotes.length} document{quotes.length > 1 ? "s" : ""}</p></div><Button onClick={() => create("devis")}><Plus />Créer un devis</Button></div>
    {notice && <p role="status" className="mt-4 rounded-md bg-accent p-3 text-sm text-accent-foreground"><CheckCircle2 className="mr-2 inline size-4" />{notice}</p>}
    <div className="my-6 grid gap-4 sm:grid-cols-3">{[["Montant des devis", euro(quotes.reduce((s, d) => s + documentTotals(d.lines, d.discount).total, 0))], ["Brouillons", quotes.filter(d => d.status === "Brouillon").length], ["Finalisés", quotes.filter(d => d.status === "Finalisé").length]].map(([label, value]) => <div key={label} className="border-l-2 border-primary pl-4"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-2 text-xl font-semibold">{value}</p></div>)}</div>
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border"><nav className="flex gap-1">{["Tous", "Brouillon", "Finalisé"].map(t => <Button key={t} variant="ghost" onClick={() => setTab(t)} className={`rounded-none border-b-2 ${tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}>{t === "Tous" ? "Tous" : `${t}s`}</Button>)}</nav><div className="relative mb-3"><Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" /><Input aria-label="Rechercher un devis" value={search} onChange={e => setSearch(e.target.value)} placeholder="Client ou numéro…" className="bg-card pl-9" /></div></div>
    {!rows.length ? <div className="py-20 text-center"><FileText className="mx-auto size-10 text-primary" /><h2 className="mt-5 text-lg font-semibold">{quotes.length ? "Aucun devis ne correspond" : "Aucun devis pour le moment"}</h2><Button className="mt-5" variant="outline" onClick={() => quotes.length ? (setTab("Tous"), setSearch("")) : create("devis")}>{quotes.length ? "Réinitialiser les filtres" : "Créer un premier devis"}</Button></div> : <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-card"><table className="w-full min-w-[700px] text-sm"><thead className="border-b border-border text-left text-xs text-muted-foreground"><tr>{["Numéro", "Client", "Statut", "Validité", "Montant TTC", ""].map((h, i) => <th key={i} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead><tbody className="divide-y divide-border">{rows.map(d => <tr key={d.id}><td className="px-4 py-3"><Button variant="link" onClick={() => edit(d)}>{d.number}</Button></td><td className="px-4 py-3 font-medium">{d.client || "Client à renseigner"}</td><td className="px-4 py-3"><span className={`rounded px-2 py-1 text-xs ${d.status === "Finalisé" ? "bg-success/10 text-success" : "bg-secondary text-muted-foreground"}`}>{d.status}</span></td><td className="px-4 py-3">{d.due}</td><td className="px-4 py-3 font-semibold">{euro(documentTotals(d.lines, d.discount).total)}</td><td className="px-4 py-3"><Button variant="outline" size="sm" disabled={d.status !== "Finalisé"} onClick={() => convert(d)}><ArrowRight />{documents.some(i => i.sourceId === d.id) ? "Ouvrir la facture" : "Convertir en facture"}</Button></td></tr>)}</tbody></table></div>}
  </AppShell>;
}