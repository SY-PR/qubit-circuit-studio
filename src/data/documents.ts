export type DocumentKind = "facture" | "devis" | "avoir" | "proforma";
export const documentLabels: Record<DocumentKind, string> = { facture: "Facture", devis: "Devis", avoir: "Avoir", proforma: "Pro forma" };
export type DocumentLine = { id: string; label: string; quantity: number; unit: string; price: number; vat: number; discount: number };
export type SalesDocument = {
  id: string; kind: DocumentKind; number: string; status: "Brouillon" | "Finalisé"; client: string; email: string; address: string;
  date: string; due: string; title: string; reference: string; sourceId?: string; lines: DocumentLine[];
  discount: number; payment: string; notes: string;
};
export const roundMoney = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
export function documentTotals(lines: DocumentLine[], discount = 0) {
  const gross = roundMoney(lines.reduce((sum, l) => sum + roundMoney(l.quantity * l.price * (1 - l.discount / 100)), 0));
  const netLines = lines.map(l => ({ ...l, net: roundMoney(l.quantity * l.price * (1 - l.discount / 100) * (1 - discount / 100)) }));
  const net = roundMoney(netLines.reduce((sum, l) => sum + l.net, 0));
  const vat = roundMoney(netLines.reduce((sum, l) => sum + roundMoney(l.net * l.vat / 100), 0));
  return { gross, discount: roundMoney(gross - net), net, vat, total: roundMoney(net + vat) };
}
export function validateDocument(doc: SalesDocument, step?: number) {
  const errors: Record<string, string> = {};
  if (step === undefined || step === 0) {
    if (!doc.client.trim()) errors.client = "Renseignez le nom du client.";
    if (doc.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doc.email)) errors.email = "Renseignez une adresse e-mail valide.";
    if (!doc.address.trim()) errors.address = "Renseignez l’adresse de facturation.";
  }
  if (step === undefined || step === 1) {
    if (!doc.lines.length) errors.lines = "Ajoutez au moins une prestation.";
    doc.lines.forEach((l, i) => {
      if (!l.label.trim()) errors[`line-${i}`] = "Ajoutez une désignation.";
      else if (!Number.isFinite(l.quantity) || l.quantity <= 0 || !Number.isFinite(l.price) || l.price < 0) errors[`line-${i}`] = "La quantité doit être positive et le prix ne peut pas être négatif.";
      else if (!Number.isFinite(l.discount) || l.discount < 0 || l.discount > 100 || !Number.isFinite(l.vat) || l.vat < 0) errors[`line-${i}`] = "Vérifiez la TVA et la remise (0 à 100 %).";
    });
    if (!Number.isFinite(doc.discount) || doc.discount < 0 || doc.discount > 100) errors.discount = "La remise doit être comprise entre 0 et 100 %.";
  }
  if (step === undefined || step === 2) {
    if (!doc.date || !doc.due || doc.due < doc.date) errors.due = "La date de fin doit être postérieure ou égale à la date d’émission.";
    if (doc.kind === "avoir" && !doc.reference.trim()) errors.reference = "Indiquez la facture concernée par cet avoir.";
  }
  return errors;
}
export function blankDocument(kind: DocumentKind, number: string, today: string): SalesDocument {
  const due = new Date(`${today}T12:00:00Z`); due.setUTCDate(due.getUTCDate() + 30);
  return { id: crypto.randomUUID(), kind, number, status: "Brouillon", client: "", email: "", address: "", date: today, due: due.toISOString().slice(0, 10), title: "", reference: "", lines: [{ id: crypto.randomUUID(), label: "", quantity: 1, unit: "unité", price: 0, vat: 20, discount: 0 }], discount: 0, payment: "Virement bancaire", notes: "" };
}