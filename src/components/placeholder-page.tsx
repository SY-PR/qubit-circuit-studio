import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";

export function PlaceholderPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <AppShell>
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p>
      <div
        className="mt-6 grid place-items-center rounded-xl border border-dashed border-border bg-card px-6 py-20 text-center"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <p className="text-sm font-medium">Aucun résultat</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Les données de cette section apparaîtront ici une fois vos comptes alimentés.
        </p>
        {children}
      </div>
    </AppShell>
  );
}
