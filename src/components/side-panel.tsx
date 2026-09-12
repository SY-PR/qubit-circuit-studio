import type { ReactNode } from "react";
import { X } from "lucide-react";

export function SidePanel({
  open,
  onClose,
  title,
  actions,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        aria-label="Fermer le panneau"
        onClick={onClose}
        className="absolute inset-0 bg-foreground/30"
      />
      <aside className="relative flex h-full w-full max-w-xl flex-col border-l border-border bg-card shadow-xl">
        <header className="flex items-center gap-3 border-b border-border px-5 py-3">
          <h2 className="flex-1 truncate text-base font-semibold">{title}</h2>
          {actions}
          <button onClick={onClose} aria-label="Fermer" className="text-muted-foreground hover:text-foreground">
            <X className="size-4" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </aside>
    </div>
  );
}

export function DropZone({ hint }: { hint: string }) {
  return (
    <div className="grid h-full min-h-72 place-items-center rounded-lg border border-dashed border-border p-8 text-center">
      <div>
        <p className="text-base font-semibold">Déposez les documents ici</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{hint}</p>
        <button className="mt-4 rounded-md border border-primary/40 bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">
          Ajouter
        </button>
      </div>
    </div>
  );
}
