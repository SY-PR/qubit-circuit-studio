import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Link2, MoreHorizontal, Plus, ExternalLink } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { banques, euro } from "@/data/mock";

export const Route = createFileRoute("/connexions-bancaires")({
  head: () => ({
    meta: [
      { title: "Connexions bancaires — Pennylane" },
      {
        name: "description",
        content: "Connectez vos comptes bancaires et synchronisez toutes vos transactions en sécurité.",
      },
      { property: "og:title", content: "Connexions bancaires — Pennylane" },
      { property: "og:description", content: "Gestion des comptes et synchronisations bancaires." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConnexionsPage,
});

const menu = [
  "Connexions bancaires",
  "Transmission de factures",
  "Facturation clients",
  "Catégories analytiques",
  "Centre de règles",
  "Connectivité",
];

function ConnexionsPage() {
  return (
    <AppShell>
      <div className="flex gap-6">
        <aside className="hidden w-56 shrink-0 lg:block">
          <p className="text-lg font-semibold">Paramètres entreprise</p>
          <nav className="mt-3">
            {menu.map((m) => (
              <p
                key={m}
                className={`mt-1 rounded-md px-2 py-1.5 text-sm ${
                  m === "Connexions bancaires"
                    ? "bg-accent font-medium text-accent-foreground"
                    : "text-muted-foreground hover:bg-secondary"
                }`}
              >
                {m}
              </p>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Connexions bancaires</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Synchronisez toutes vos transactions au même endroit, en toute sécurité.{" "}
                <span className="inline-flex items-center gap-1 text-primary underline">
                  En savoir plus <ExternalLink className="size-3" />
                </span>
              </p>
            </div>
            <button className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
              <Plus className="size-4" /> Ajouter un compte
            </button>
          </div>

          <div className="mt-8 space-y-8">
            {banques.map((b) => (
              <section key={b.banque}>
                <h2 className="text-lg font-semibold">{b.banque}</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {b.connectee ? (
                    <>Connecté avec <span className="font-medium text-foreground">Powens</span></>
                  ) : (
                    <>
                      Banque non connectée{" "}
                      <span className="ml-1 rounded bg-secondary px-1.5 py-0.5 font-medium text-foreground">
                        Import manuel des relevés
                      </span>
                    </>
                  )}
                </p>

                <div className="mt-3 space-y-3">
                  {b.comptes.map((c) => (
                    <div
                      key={c.nom}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-4 ${
                        b.connectee ? "border-l-4 border-l-success border-border" : "border-border"
                      }`}
                      style={{ boxShadow: "var(--shadow-card)" }}
                    >
                      <div>
                        <p className="font-medium">{c.nom}</p>
                        {c.synchro && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs">
                            <span className="flex items-center gap-1 rounded bg-success/10 px-1.5 py-0.5 font-medium text-success">
                              <CheckCircle2 className="size-3" /> Synchronisé
                            </span>
                            <span className="text-muted-foreground">{c.synchro}</span>
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        {c.type && <span className="rounded bg-secondary px-2 py-1 text-xs">{c.type}</span>}
                        {c.solde !== undefined && (
                          <span className="text-sm font-medium">EUR {euro(c.solde)}</span>
                        )}
                        {!b.connectee && (
                          <button className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm hover:bg-secondary">
                            <Link2 className="size-3.5" /> Connecter
                          </button>
                        )}
                        <MoreHorizontal className="size-4 text-muted-foreground" />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
