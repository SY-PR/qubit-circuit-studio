import { createContext, useContext, useState, type ReactNode } from "react";
import { blankDocument, type DocumentKind, type SalesDocument } from "@/data/documents";

type DocumentsState = { documents: SalesDocument[]; active: SalesDocument | null; notice: string; create: (kind: DocumentKind) => void; edit: (doc: SalesDocument) => void; close: () => void; save: (doc: SalesDocument) => void; convert: (doc: SalesDocument) => void };
const DocumentsContext = createContext<DocumentsState | null>(null);
export function DocumentsProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<SalesDocument[]>([]);
  const [active, setActive] = useState<SalesDocument | null>(null);
  const [notice, setNotice] = useState("");
  function create(kind: DocumentKind) {
    const today = new Date().toISOString().slice(0, 10);
    const prefix = { facture: "FA", devis: "DE", avoir: "AV", proforma: "PF" }[kind];
    setActive(blankDocument(kind, `${prefix}-${today.slice(0, 4)}-${String(documents.filter(d => d.kind === kind).length + 1).padStart(4, "0")}`, today));
  }
  function save(doc: SalesDocument) {
    setDocuments(current => [doc, ...current.filter(d => d.id !== doc.id)]);
    setNotice(`${doc.number} · ${doc.status === "Brouillon" ? "Brouillon enregistré" : "Document finalisé"}`);
    setActive(null);
  }
  function convert(doc: SalesDocument) {
    const existing = documents.find(d => d.sourceId === doc.id);
    if (existing) { setActive(existing); return; }
    const today = new Date().toISOString().slice(0, 10);
    const invoice = blankDocument("facture", `FA-${today.slice(0, 4)}-${String(documents.filter(d => d.kind === "facture").length + 1).padStart(4, "0")}`, today);
    setActive({ ...invoice, client: doc.client, email: doc.email, address: doc.address, title: doc.title, lines: doc.lines.map(l => ({ ...l })), discount: doc.discount, notes: doc.notes, payment: doc.payment, reference: doc.number, sourceId: doc.id });
  }
  return <DocumentsContext.Provider value={{ documents, active, notice, create, edit: setActive, close: () => setActive(null), save, convert }}>{children}</DocumentsContext.Provider>;
}
export function useDocuments() {
  const context = useContext(DocumentsContext);
  if (!context) throw new Error("DocumentsProvider is required");
  return context;
}