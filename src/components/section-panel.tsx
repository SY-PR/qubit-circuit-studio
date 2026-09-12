import { PanelLeftClose, PanelLeftOpen, ExternalLink } from "lucide-react";
import { useState, type ReactNode } from "react";

export type SectionItem = { id: string; label: string; external?: boolean; group?: number };

export function SectionLayout({
  title,
  items,
  active,
  onSelect,
  headerAction,
  children,
}: {
  title: string;
  items: SectionItem[];
  active: string;
  onSelect: (id: string) => void;
  headerAction?: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);
  const groups = [...new Set(items.map((i) => i.group ?? 0))];

  return (
    <div className="flex min-h-full gap-6">
      {open ? (
        <div className="hidden w-64 shrink-0 lg:block">
          <div className="flex items-center gap-2 pb-3">
            <h2 className="flex-1 text-lg font-semibold">{title}</h2>
            <button onClick={() => setOpen(false)} aria-label="Réduire le panneau">
              <PanelLeftClose className="size-4 text-muted-foreground" />
            </button>
          </div>
          {headerAction}
          <nav className="mt-3 space-y-4">
            {groups.map((g) => (
              <div key={g} className="space-y-0.5 border-t border-border pt-3 first:border-0 first:pt-0">
                {items
                  .filter((i) => (i.group ?? 0) === g)
                  .map((item) => (
                    <button
                      key={item.id}
                      onClick={() => onSelect(item.id)}
                      className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                        active === item.id
                          ? "bg-accent font-medium text-accent-foreground"
                          : "text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      <span className="flex-1">{item.label}</span>
                      {item.external && <ExternalLink className="size-3.5" />}
                    </button>
                  ))}
              </div>
            ))}
          </nav>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Afficher le panneau"
          className="hidden h-9 shrink-0 items-center rounded-md border border-border bg-card px-2 lg:flex"
        >
          <PanelLeftOpen className="size-4 text-muted-foreground" />
        </button>
      )}

      <div className="min-w-0 flex-1">
        <div className="mb-4 flex flex-wrap gap-2 lg:hidden">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`rounded-md border px-3 py-1.5 text-xs ${
                active === item.id
                  ? "border-primary/40 bg-accent font-medium text-accent-foreground"
                  : "border-border bg-card text-muted-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}
