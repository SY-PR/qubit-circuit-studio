import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Copy, Eye, FileText, Plus, Save, Trash2 } from "lucide-react";
import { SidePanel } from "@/components/side-panel";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { useDocuments } from "@/components/documents-context";
import { documentLabels, documentTotals, validateDocument, type DocumentLine, type SalesDocument } from "@/data/documents";
import { euro, facturesClients } from "@/data/mock";

const steps = ["Client", "Prestations", "Conditions", "Vérification"];
const clients = [...new Set(facturesClients.map(f => f.client))];

export function DocumentComposer() {
  const { active } = useDocuments();
  return active ? <Composer key={active.id} initial={active} /> : null;
}
function Composer({ initial }: { initial: SalesDocument }) {
  const { close, save } = useDocuments();
  const [doc, setDoc] = useState(initial);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const totals = documentTotals(doc.lines, doc.discount);
  function update<K extends keyof SalesDocument>(key: K, value: SalesDocument[K]) { setDoc(d => ({ ...d, [key]: value })); setErrors({}); }
  function lineUpdate(index: number, key: keyof DocumentLine, value: string | number) { update("lines", doc.lines.map((l, i) => i === index ? { ...l, [key]: value } : l)); }
  function next() {
    const found = validateDocument(doc, step); setErrors(found);
    if (Object.keys(found).length) return;
    setStep(s => Math.min(3, s + 1));
  }
  function finish() {
    const found = validateDocument(doc); setErrors(found);
    if (Object.keys(found).length) { setStep(found.client || found.address || found.email ? 0 : Object.keys(found).some(k => k.startsWith("line") || k === "discount") ? 1 : 2); return; }
    save({ ...doc, status: "Finalisé" });
  }
  function requestClose() { if (JSON.stringify(doc) !== JSON.stringify(initial)) setConfirmClose(true); else close(); }
  return <SidePanel open onClose={requestClose} wide title={`${documentLabels[doc.kind]} · ${doc.number}`} actions={<span className="rounded bg-secondary px-2 py-1 text-xs text-muted-foreground">{doc.status}</span>} footer={
    <div className="flex flex-wrap items-center justify-between gap-2">
      <Button variant="ghost" onClick={() => step ? setStep(step - 1) : requestClose()}><ArrowLeft />{step ? "Retour" : "Annuler"}</Button>
      <div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => save({ ...doc, status: "Brouillon" })}><Save /><span className="hidden sm:inline">Enregistrer le </span>brouillon</Button>
      {step < 3 ? <Button onClick={next}>Continuer<ArrowRight /></Button> : <Button onClick={finish}><Check />{doc.kind === "devis" ? "Finaliser le devis" : "Finaliser"}</Button>}</div>
    </div>
  }>
    {confirmClose ? <div className="mx-auto max-w-md py-16"><Save className="mb-4 size-8 text-primary" /><h3 className="text-xl font-semibold">Conserver vos modifications ?</h3><p className="mt-2 text-sm text-muted-foreground">Votre document n’a pas encore été enregistré.</p><div className="mt-6 flex flex-wrap gap-2"><Button onClick={() => save({ ...doc, status: "Brouillon" })}>Enregistrer le brouillon</Button><Button variant="outline" onClick={() => setConfirmClose(false)}>Reprendre</Button><Button variant="ghost" onClick={close}>Abandonner</Button></div></div> : <>
    <nav aria-label="Étapes de création" className="mb-6 grid grid-cols-4 border-b border-border">{steps.map((label, i) => <Button key={label} variant="ghost" disabled={i > step} onClick={() => { setStep(i); setPreview(false); }} aria-current={i === step ? "step" : undefined} className={`h-auto flex-col gap-2 rounded-none border-b-2 px-1 pb-3 sm:flex-row ${i === step ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}><span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${i <= step ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{i < step ? <Check className="size-3" /> : i + 1}</span><span className="text-[11px] sm:text-sm">{label}</span></Button>)}</nav>
    <div className="mb-4 flex justify-end lg:hidden"><Button variant="outline" size="sm" onClick={() => setPreview(!preview)}><Eye />{preview ? "Revenir au formulaire" : "Aperçu du document"}</Button></div>
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className={preview ? "hidden lg:block" : "min-w-0"}>
        <div className="mb-6"><p className="text-xs font-medium uppercase text-muted-foreground">{documentLabels[doc.kind]} · Étape {step + 1} sur 4</p><h3 className="mt-2 text-xl font-semibold">{["À qui s’adresse ce document ?", "Détaillez vos prestations", "Dates et conditions", "Votre document est prêt à être vérifié"][step]}</h3></div>
        <form onSubmit={e => { e.preventDefault(); step === 3 ? finish() : next(); }} className="space-y-5">
        {step === 0 && <>
          <FormField label="Client existant" value={clients.includes(doc.client) ? doc.client : ""} onChange={v => { if (v) update("client", v); }}><option value="">Sélectionner un client…</option>{clients.map(c => <option key={c}>{c}</option>)}</FormField>
          <div className="border-t border-border pt-5"><FormField label="Nom / Raison sociale" value={doc.client} onChange={v => update("client", v)} required error={errors.client} placeholder="Nom du client" /></div>
          <FormField label="E-mail de contact" value={doc.email} onChange={v => update("email", v)} type="email" error={errors.email} placeholder="contact@entreprise.fr" />
          <FormField label="Adresse de facturation" value={doc.address} onChange={v => update("address", v)} multiline required error={errors.address} placeholder="Adresse, code postal, ville et pays" />
          <FormField label="Objet du document" value={doc.title} onChange={v => update("title", v)} placeholder="Ex. Accompagnement mensuel" />
        </>}
        {step === 1 && <>
          {doc.lines.map((line, i) => <fieldset key={line.id} className="space-y-3 border-b border-border pb-5"><legend className="mb-3 w-full"><span className="flex items-center justify-between"><span className="text-sm font-semibold">Prestation {i + 1}</span><span className="flex gap-1"><Button type="button" variant="ghost" size="icon" title="Dupliquer la prestation" aria-label={`Dupliquer la prestation ${i + 1}`} onClick={() => update("lines", [...doc.lines, { ...line, id: crypto.randomUUID() }])}><Copy /></Button><Button type="button" variant="ghost" size="icon" title="Supprimer la prestation" aria-label={`Supprimer la prestation ${i + 1}`} onClick={() => update("lines", doc.lines.filter(l => l.id !== line.id))}><Trash2 /></Button></span></span></legend>
            <FormField label="Désignation" value={line.label} onChange={v => lineUpdate(i, "label", v)} required placeholder="Produit ou service" error={errors[`line-${i}`]} />
            <div className="grid grid-cols-2 gap-3"><FormField label="Quantité" type="number" min={0.01} step="any" value={line.quantity} onChange={v => lineUpdate(i, "quantity", Number(v))} /><FormField label="Unité" value={line.unit} onChange={v => lineUpdate(i, "unit", v)}>{["unité", "heure", "jour", "mois", "forfait"].map(u => <option key={u}>{u}</option>)}</FormField></div>
            <div className="grid grid-cols-2 gap-3"><FormField label="Prix unitaire HT (€)" type="number" min={0} step="0.01" value={line.price} onChange={v => lineUpdate(i, "price", Number(v))} /><FormField label="TVA" value={line.vat} onChange={v => lineUpdate(i, "vat", Number(v))}>{[20, 10, 5.5, 2.1, 0].map(v => <option key={v} value={v}>{v} %</option>)}</FormField></div>
            <div className="flex items-end gap-4"><FormField className="w-36" label="Remise (%)" type="number" min={0} max={100} value={line.discount} onChange={v => lineUpdate(i, "discount", Number(v))} /><p className="ml-auto pb-2 text-sm font-semibold">{euro(documentTotals([line]).net)} HT</p></div>
          </fieldset>)}
          {errors.lines && <p role="alert" className="text-sm text-destructive">{errors.lines}</p>}
          <Button type="button" variant="outline" className="w-full" onClick={() => update("lines", [...doc.lines, { id: crypto.randomUUID(), label: "", quantity: 1, unit: "unité", price: 0, vat: 20, discount: 0 }])}><Plus />Ajouter une prestation</Button>
          <FormField label="Remise globale (%)" type="number" min={0} max={100} value={doc.discount} onChange={v => update("discount", Number(v))} error={errors.discount} />
        </>}
        {step === 2 && <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><FormField label="Date d’émission" type="date" required value={doc.date} onChange={v => update("date", v)} /><FormField label={doc.kind === "devis" ? "Valable jusqu’au" : "Échéance"} type="date" required value={doc.due} onChange={v => update("due", v)} error={errors.due} /></div>
          <FormField label={doc.kind === "avoir" ? "Facture d’origine" : "Référence / Bon de commande"} value={doc.reference} required={doc.kind === "avoir"} onChange={v => update("reference", v)} error={errors.reference} placeholder={doc.kind === "avoir" ? "FA-…" : "Référence facultative"} />
          <FormField label="Mode de règlement" value={doc.payment} onChange={v => update("payment", v)}>{["Virement bancaire", "Carte bancaire", "Prélèvement", "Chèque"].map(p => <option key={p}>{p}</option>)}</FormField>
          <FormField label="Notes et conditions particulières" multiline value={doc.notes} onChange={v => update("notes", v)} placeholder="Conditions de règlement, modalités de prestation…" />
        </>}
        {step === 3 && <div className="space-y-5"><div className="flex items-center gap-3 border-b border-border pb-5"><CheckCircle2 className="size-7 shrink-0 text-success" /><div><p className="font-semibold">Toutes les informations sont renseignées</p><p className="text-sm text-muted-foreground">{doc.client} · {doc.lines.length} prestation{doc.lines.length > 1 ? "s" : ""}</p></div></div>{[0, 1, 2].map(i => <div key={i} className="flex items-center justify-between gap-2 border-b border-border pb-4"><div><p className="text-xs text-muted-foreground">{steps[i]}</p><p className="mt-1 break-words text-sm font-medium">{i === 0 ? doc.client : i === 1 ? `${euro(totals.total)} TTC` : `${doc.payment} · ${doc.due}`}</p></div><Button type="button" variant="link" size="sm" onClick={() => setStep(i)}>Modifier</Button></div>)}<p className="text-sm text-muted-foreground">{doc.kind === "avoir" ? "Cet avoir référence la facture " + doc.reference + "." : "Le document sera disponible dans votre liste. Aucun e-mail ne sera envoyé automatiquement."}</p></div>}
        </form>
      </div>
      <div className={`${preview ? "block" : "hidden lg:block"} min-w-0 lg:sticky lg:top-0`}><p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground"><Eye className="size-4" />Aperçu</p><DocumentPreview doc={doc} /></div>
    </div>
    </>}
  </SidePanel>;
}

export function DocumentPreview({ doc }: { doc: SalesDocument }) {
  const totals = documentTotals(doc.lines, doc.discount);
  return <article className="overflow-hidden rounded-lg border border-border bg-card p-5 text-xs shadow-sm sm:p-7" aria-label="Aperçu du document">
    <div className="flex items-start justify-between gap-3 border-b-2 border-primary pb-5"><div className="flex items-center gap-2 font-semibold text-primary"><FileText className="size-5" />pennylane</div><div className="text-right"><h3 className="text-lg font-bold">{documentLabels[doc.kind]}</h3><p className="mt-1 break-all text-muted-foreground">{doc.number}</p></div></div>
    <div className="my-5 grid grid-cols-2 gap-4"><div><p className="text-muted-foreground">Émission</p><p className="mt-1">{doc.date}</p><p className="mt-3 text-muted-foreground">{doc.kind === "devis" ? "Validité" : "Échéance"}</p><p className="mt-1">{doc.due}</p></div><div className="min-w-0"><p className="text-muted-foreground">À l’attention de</p><p className="mt-1 break-words font-semibold">{doc.client || "Nom du client"}</p><p className="mt-2 whitespace-pre-line break-words text-muted-foreground">{doc.address || "Adresse de facturation"}</p></div></div>
    {doc.title && <p className="mb-4 break-words font-semibold">{doc.title}</p>}
    {doc.reference && <p className="mb-4 break-words text-muted-foreground">Référence : {doc.reference}</p>}
    <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 border-b border-border pb-2 text-muted-foreground"><span>Désignation</span><span>Qté</span><span>Total HT</span></div>
    {doc.lines.map(l => <div key={l.id} className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 border-b border-border py-3"><div className="min-w-0"><p className="break-words">{l.label || "Votre prestation"}</p><p className="mt-1 text-[10px] text-muted-foreground">{euro(l.price)} / {l.unit} · TVA {l.vat} %{l.discount > 0 ? ` · Remise ${l.discount} %` : ""}</p></div><span>{l.quantity}</span><span>{euro(documentTotals([l]).net)}</span></div>)}
    <dl className="ml-auto mt-6 max-w-64 space-y-2"><div className="flex justify-between gap-4"><dt>Sous-total HT</dt><dd>{euro(totals.gross)}</dd></div>{doc.discount > 0 && <div className="flex justify-between gap-4"><dt>Remise {doc.discount} %</dt><dd>− {euro(totals.discount)}</dd></div>}<div className="flex justify-between gap-4"><dt>Total HT</dt><dd>{euro(totals.net)}</dd></div><div className="flex justify-between gap-4"><dt>TVA</dt><dd>{euro(totals.vat)}</dd></div><div className="flex justify-between gap-4 border-t border-primary pt-3 text-base font-bold text-primary"><dt>{doc.kind === "avoir" ? "Total à créditer" : "Total TTC"}</dt><dd className="whitespace-nowrap">{euro(totals.total)}</dd></div></dl>
    <div className="mt-8 border-t border-border pt-4 text-muted-foreground"><p>{doc.payment}</p>{doc.notes && <p className="mt-3 whitespace-pre-line break-words">{doc.notes}</p>}{doc.kind === "devis" && <div className="mt-6 border-t border-dashed border-border pt-3">Bon pour accord · Date et signature</div>}</div>
  </article>;
}