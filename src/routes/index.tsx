import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Receipt, Upload, BarChart3, Info, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { euro, kpis, transactions, facturesClients } from "@/data/mock";
import { useDocuments } from "@/components/documents-context";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Accueil — Pennylane, la gestion financière simplifiée" },
      {
        name: "description",
        content:
          "Tableau de bord de gestion : soldes bancaires, encaissements, factures clients et fournisseurs en un coup d'œil.",
      },
      { property: "og:title", content: "Accueil — Pennylane" },
      {
        property: "og:description",
        content: "Suivez vos soldes, transactions et factures depuis un tableau de bord unique.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Accueil,
});

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-border bg-card p-5 ${className}`}
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1 text-xs text-muted-foreground">
      {children}
      <Info className="size-3" />
    </p>
  );
}

function Accueil() {
  const { create } = useDocuments();
  const navigate = useNavigate();
  const actions = [
    { icon: FileText, label: "Créer un devis" },
    { icon: Receipt, label: "Créer une facture client" },
    { icon: Upload, label: "Ajouter une facture fournisseur" },
  ];

  return (
    <AppShell>
      <h1 className="text-3xl font-bold tracking-tight">👋 Bienvenue, MAXIME !</h1>

      <div className="mt-5 flex flex-wrap gap-3">
        {actions.map(({ icon: Icon, label }, i) => (
          <Button
            key={label}
            variant="outline"
            onClick={() => i === 2 ? navigate({ to: "/factures-fournisseurs" }) : create(i === 0 ? "devis" : "facture")}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <Icon className="size-4 text-primary" />
            {label}
          </Button>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Chiffres clés - Août</h2>
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <BarChart3 className="size-4" /> Voir le tableau de bord
        </button>
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <Card className="bg-secondary/60">
          <Label>Solde des comptes</Label>
          <p className="mt-1 text-2xl font-semibold">{euro(kpis.solde)}</p>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Encaissements</p>
              <p className="mt-1 flex items-center gap-1.5 font-medium">
                <ArrowUpRight className="size-4 text-success" />
                {euro(kpis.encaissements)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Décaissements</p>
              <p className="mt-1 flex items-center gap-1.5 font-medium">
                <ArrowDownRight className="size-4 text-destructive" />
                {euro(kpis.decaissements)}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Total facturé</Label>
              <p className="mt-1 text-2xl font-semibold">
                {euro(kpis.totalFacture)} <span className="text-xs text-muted-foreground">HT</span>
              </p>
            </div>
            <div>
              <Label>Encours client</Label>
              <p className="mt-1 text-2xl font-semibold">
                {euro(kpis.encoursClient)} <span className="text-xs text-muted-foreground">HT</span>
              </p>
            </div>
            <div className="mt-4">
              <p className="text-xs text-muted-foreground">Total achats</p>
              <p className="mt-1 text-muted-foreground">-</p>
            </div>
            <div className="mt-4">
              <p className="text-xs text-muted-foreground">À payer</p>
              <p className="mt-1 text-muted-foreground">-</p>
            </div>
          </div>
        </Card>
      </div>

      <h2 className="mt-8 text-lg font-semibold">Actions à faire</h2>
      <Card className="mt-3 grid gap-6 sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground">Transactions non justifiées</p>
          <p className="mt-1 text-lg font-semibold">{kpis.transactionsNonJustifiees} transactions</p>
          <Link
            to="/transactions"
            className="mt-3 inline-block rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Justifier
          </Link>
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            Factures clients en retard
            <span className="grid size-4 place-items-center rounded-full bg-destructive/10 text-[10px] font-bold text-destructive">
              1
            </span>
          </p>
          <p className="mt-1 text-lg font-semibold">
            {euro(kpis.facturesEnRetard)} <span className="text-xs text-muted-foreground">HT</span>
          </p>
          <Link
            to="/factures-clients"
            className="mt-3 inline-block rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Relancer
          </Link>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Factures fournisseurs en retard</p>
          <p className="mt-1 text-lg font-semibold text-muted-foreground">-</p>
        </div>
      </Card>

      <h2 className="mt-8 text-lg font-semibold">Activités récentes</h2>
      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="text-sm font-semibold">Transactions</p>
          <ul className="mt-3 divide-y divide-border">
            {transactions.slice(0, 4).map((t) => (
              <li key={t.id} className="flex items-center justify-between py-2.5 text-sm">
                <span className="min-w-0">
                  <span className="block truncate font-medium">{t.libelle}</span>
                  <span className="text-xs text-muted-foreground">{t.date}</span>
                </span>
                <span className={t.montant < 0 ? "font-medium" : "font-medium text-success"}>
                  {t.montant < 0 ? "-" : ""}
                  {euro(Math.abs(t.montant))}
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <p className="text-sm font-semibold">
            Factures clients <span className="text-xs text-muted-foreground">(HT)</span>
          </p>
          <ul className="mt-3 divide-y divide-border">
            {facturesClients.slice(0, 4).map((f) => (
              <li key={f.numero} className="flex items-center justify-between py-2.5 text-sm">
                <span className="min-w-0">
                  <span className="block truncate font-medium">{f.client}</span>
                  <span className="text-xs text-muted-foreground">{f.emission}</span>
                </span>
                <span className="font-medium">{euro(f.montant)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}
