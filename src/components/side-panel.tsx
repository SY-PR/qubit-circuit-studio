import { useRef, useState, type ReactNode } from "react";
import { FileText, UploadCloud, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";

export function SidePanel({
  open,
  onClose,
  title,
  actions,
  footer,
  wide = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  actions?: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) {
  if (!open) return null;

  return (
    <Dialog.Root open={open} onOpenChange={value => { if (!value) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/30" />
        <Dialog.Content aria-describedby={undefined} className={`fixed inset-y-0 right-0 z-50 flex h-dvh w-full flex-col border-l border-border bg-card shadow-xl outline-none ${wide ? "max-w-6xl" : "max-w-xl"}`}>
          <header className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3 sm:px-6">
            <Dialog.Title className="min-w-0 flex-1 text-base font-semibold">{title}</Dialog.Title>
            {actions}
            <Button onClick={onClose} variant="ghost" size="icon" aria-label="Fermer" title="Fermer"><X /></Button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">{children}</div>
          {footer && <footer className="shrink-0 border-t border-border bg-card p-4 sm:px-6">{footer}</footer>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function DropZone({ hint, accept = ".pdf,.png,.jpg,.jpeg", onFilesChange }: { hint: string; accept?: string; onFilesChange?: (files: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  function update(next: File[]) { setFiles(next); onFilesChange?.(next); }
  function add(incoming: File[]) {
    const allowed = accept.split(",");
    const valid = incoming.filter(f => allowed.some(ext => f.name.toLowerCase().endsWith(ext)) && f.size <= 20 * 1024 * 1024);
    setError(valid.length !== incoming.length ? "Certains fichiers ont été refusés : vérifiez le format et la taille (20 Mo maximum)." : "");
    update([...files, ...valid.filter(f => !files.some(existing => existing.name === f.name && existing.size === f.size))]);
  }
  return <div className="space-y-4">
    <div onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={e => { e.preventDefault(); setDragging(false); add(Array.from(e.dataTransfer.files)); }} className={`grid min-h-64 place-items-center rounded-lg border border-dashed p-6 text-center ${dragging ? "border-primary bg-accent" : "border-border bg-muted/40"}`}>
      <div><UploadCloud className="mx-auto mb-4 size-9 text-primary" /><p className="font-semibold">Déposez vos documents ici</p><p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{hint}</p><p className="mt-2 text-xs text-muted-foreground">20 Mo maximum par fichier</p>
      <Button variant="outline" className="mt-5" onClick={() => input.current?.click()}><UploadCloud /> Choisir des fichiers</Button>
      <input ref={input} type="file" accept={accept} multiple className="sr-only" aria-label="Fichiers à importer" onChange={e => { add(Array.from(e.target.files ?? [])); e.target.value = ""; }} /></div>
    </div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    {files.length > 0 && <ul className="divide-y divide-border rounded-lg border border-border">{files.map((f, i) => <li key={`${f.name}-${i}`} className="flex items-center gap-3 px-3 py-2"><FileText className="size-5 shrink-0 text-primary" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{f.name}</p><p className="text-xs text-muted-foreground">{(f.size / 1024).toFixed(1)} Ko · Prêt à importer</p></div><Button variant="ghost" size="icon" title={`Retirer ${f.name}`} aria-label={`Retirer ${f.name}`} onClick={() => update(files.filter((_, index) => index !== i))}><X /></Button></li>)}</ul>}
  </div>;
}
