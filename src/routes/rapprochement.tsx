import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  Check,
  CheckCircle2,
  CircleAlert,
  Landmark,
  Link2,
  Unlink,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { SidePanel } from "@/components/side-panel";
import {
  ecrituresComptables,
  euroFr,
  operationsBancaires,
  type EcritureComptable,
  type OperationBancaire,
} from "@/data/rapprochement";

export const Route = createFileRoute("/rapprochement")({
  head: () => ({
    meta: [
      { title: "Rapprochement bancaire — Pennylane" },
      { name: "description", content: "Rapprochez vos opérations bancaires avec vos écritures comptables." },
      { property: "og:title", content: "Rapprochement bancaire — Pennylane" },
      { property: "og:description", content: "Rapprochez vos opérations bancaires avec vos écritures comptables." },
    ],
  }),
  component: RapprochementPage,
});

type Match = { op: OperationBancaire; ec: EcritureComptable; valide: boolean };

function RapprochementPage() {
  const [matches, setMatches] = useState<Match[]>([
    { op: operationsBancaires[1]!, ec: ecrituresComptables[1]!, valide: true },
    { op: operationsBancaires[7]!, ec: ecrituresComptables[6]!, valide: true },
  ]);
  const [selOp, setSelOp] = useState<string | null>(null);
  const [selEc, setSelEc] = useState<string | null>(null);
  const [detail, setDetail] = useState<Match | null>(null);
  const [onglet, setOnglet] = useState<"a_rapprocher" | "rapprochees" | "non_rapprochees">("a_rapprocher");

  const matchedOps = useMemo(() => new Set(matches.map((m) => m.op.id)), [matches]);
  const matchedEcs = useMemo(() => new Set(matches.map((m) => m.ec.id)), [matches]);

  const opsLibres = operationsBancaires.filter((o) => !matchedOps.has(o.id));
  const ecsLibres = ecrituresComptables.filter((e) => !matchedEcs.has(e.id));

  const selectedOp = operationsBancaires.find((o) => o.id === selOp) ?? null;
  const selectedEc = ecrituresComptables.find((e) => e.id === selEc) ?? null;
  const ecart =
    selectedOp && selectedEc ? Math.abs(selectedOp.montant - selectedEc.montant) : null;
  const peutRapprocher = selectedOp !== null && selectedEc !== null && (ecart ?? 1) < 0.005;

  const rapprocher = () => {
    if (!selectedOp || !selectedEc) return;
    setMatches((m) => [...m, { op: selectedOp, ec: selectedEc, valide: false }]);
    setSelOp(null);
    setSelEc(null);
  };

  const valider = (opId: string) =>
    setMatches((m) => m.map((x) => (x.op.id === opId ? { ...x, valide: true } : x)));

  const annuler = (opId: string) => {
    setMatches((m) => m.filter((x) => x.op.id !== opId));
    setDetail(null);
  };

  const nonValidees = matches.filter((m) => !m.valide).length;
  const suggestions = (op: OperationBancaire) =>
    ecsLibres.filter((e) => Math.abs(e.montant - op.montant) < 0.005);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Rapprochement bancaire</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Crédit Agricole — compte test · Août 2024
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 font-medium text-success">
              <CheckCircle2 className="size-3.5" /> {matches.filter((m) => m.valide).length} validée(s)
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-warning/10 px-3 py-1.5 font-medium text-warning">
              <CircleAlert className="size-3.5" /> {nonValidees} à valider
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 font-medium text-muted-foreground">
              <Landmark className="size-3.5" /> {opsLibres.length} opération(s) en attente
            </span>
          </div>
        </div>

        {/* Onglets */}
        <div className="mt-5 flex gap-1 border-b border-border">
          {(
            [
              ["a_rapprocher", "À rapprocher"],
              ["rapprochees", "Rapprochées"],
              ["non_rapprochees", "Écritures non rapprochées"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setOnglet(key)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                onglet === key
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {onglet === "a_rapprocher" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Opérations bancaires */}
            <section className="rounded-xl border border-border bg-card">
              <header className="border-b border-border px-4 py-3">
                <h2 className="text-sm font-semibold">Opérations bancaires</h2>
                <p className="text-xs text-muted-foreground">
                  Sélectionnez une opération, puis l'écriture correspondante.
                </p>
              </header>
              <ul className="divide-y divide-border">
                {opsLibres.map((op) => {
                  const sugg = suggestions(op).length;
                  return (
                    <li key={op.id}>
                      <button
                        onClick={() => setSelOp(selOp === op.id ? null : op.id)}
                        className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                          selOp === op.id ? "bg-primary/5 ring-1 ring-inset ring-primary/30" : "hover:bg-muted/50"
                        }`}
                      >
                        <span
                          className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                            selOp === op.id
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border"
                          }`}
                        >
                          {selOp === op.id && <Check className="size-3" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{op.libelle}</span>
                          <span className="text-xs text-muted-foreground">{op.date}</span>
                        </span>
                        {sugg > 0 && (
                          <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                            {sugg} suggestion{sugg > 1 ? "s" : ""}
                          </span>
                        )}
                        <span
                          className={`text-sm font-semibold tabular-nums ${
                            op.montant >= 0 ? "text-success" : "text-foreground"
                          }`}
                        >
                          {op.montant >= 0 ? "+" : ""}
                          {euroFr(op.montant)}
                        </span>
                      </button>
                    </li>
                  );
                })}
                {opsLibres.length === 0 && (
                  <li className="px-4 py-8 text-center text-sm text-muted-foreground">
                    Toutes les opérations sont rapprochées 🎉
                  </li>
                )}
              </ul>
            </section>

            {/* Écritures comptables */}
            <section className="rounded-xl border border-border bg-card">
              <header className="border-b border-border px-4 py-3">
                <h2 className="text-sm font-semibold">Écritures comptables</h2>
                <p className="text-xs text-muted-foreground">
                  Journal de banque, achats et ventes à pointer.
                </p>
              </header>
              <ul className="divide-y divide-border">
                {ecsLibres.map((ec) => (
                  <li key={ec.id}>
                    <button
                      onClick={() => setSelEc(selEc === ec.id ? null : ec.id)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                        selEc === ec.id ? "bg-primary/5 ring-1 ring-inset ring-primary/30" : "hover:bg-muted/50"
                      }`}
                    >
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                          selEc === ec.id
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border"
                        }`}
                      >
                        {selEc === ec.id && <Check className="size-3" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{ec.libelle}</span>
                        <span className="text-xs text-muted-foreground">
                          {ec.date} · {ec.journal} · {ec.compte}
                        </span>
                      </span>
                      <span
                        className={`text-sm font-semibold tabular-nums ${
                          ec.montant >= 0 ? "text-success" : "text-foreground"
                        }`}
                      >
                        {ec.montant >= 0 ? "+" : ""}
                        {euroFr(ec.montant)}
                      </span>
                    </button>
                  </li>
                ))}
                {ecsLibres.length === 0 && (
                  <li className="px-4 py-8 text-center text-sm text-muted-foreground">
                    Aucune écriture en attente.
                  </li>
                )}
              </ul>
            </section>
          </div>
        )}

        {/* Barre de correspondance */}
        {onglet === "a_rapprocher" && (selectedOp || selectedEc) && (
          <div className="sticky bottom-4 mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-lg">
            <ArrowLeftRight className="size-4 text-primary" />
            <div className="min-w-0 flex-1 text-sm">
              {selectedOp && selectedEc ? (
                <>
                  <span className="font-medium">{selectedOp.libelle}</span>
                  <span className="mx-2 text-muted-foreground">↔</span>
                  <span className="font-medium">{selectedEc.libelle}</span>
                  {peutRapprocher ? (
                    <span className="ml-3 rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                      Montants identiques
                    </span>
                  ) : (
                    <span className="ml-3 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
                      Écart de {euroFr(ecart ?? 0)}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-muted-foreground">
                  Sélectionnez {selectedOp ? "une écriture comptable" : "une opération bancaire"} pour
                  créer la correspondance.
                </span>
              )}
            </div>
            <button
              onClick={() => {
                setSelOp(null);
                setSelEc(null);
              }}
              className="rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-muted"
            >
              Effacer
            </button>
            <button
              onClick={rapprocher}
              disabled={!peutRapprocher}
              className="flex items-center gap-1.5 rounded-md bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Link2 className="size-4" /> Rapprocher
            </button>
          </div>
        )}

        {onglet === "rapprochees" && (
          <section className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Opération bancaire</th>
                  <th className="hidden px-4 py-2.5 font-medium md:table-cell">Écriture comptable</th>
                  <th className="px-4 py-2.5 text-right font-medium">Montant</th>
                  <th className="px-4 py-2.5 font-medium">Statut</th>
                  <th className="px-4 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {matches.map((m) => (
                  <tr key={m.op.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="font-medium">{m.op.libelle}</div>
                      <div className="text-xs text-muted-foreground">{m.op.date}</div>
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell">
                      <div className="font-medium">{m.ec.libelle}</div>
                      <div className="text-xs text-muted-foreground">
                        {m.ec.journal} · {m.ec.compte}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">
                      {euroFr(m.op.montant)}
                    </td>
                    <td className="px-4 py-3">
                      {m.valide ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                          <CheckCircle2 className="size-3.5" /> Validée
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning">
                          <CircleAlert className="size-3.5" /> À valider
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        {!m.valide && (
                          <button
                            onClick={() => valider(m.op.id)}
                            className="rounded-md bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground"
                          >
                            Valider
                          </button>
                        )}
                        <button
                          onClick={() => setDetail(m)}
                          className="rounded-md border border-border px-3 py-1 text-xs font-medium hover:bg-muted"
                        >
                          Détail
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {matches.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-sm text-muted-foreground">
                      Aucune opération rapprochée pour le moment.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        )}

        {onglet === "non_rapprochees" && (
          <section className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
            <header className="border-b border-border px-4 py-3">
              <h2 className="text-sm font-semibold">Écritures sans opération bancaire</h2>
              <p className="text-xs text-muted-foreground">
                Ces écritures comptables n'ont pas encore de correspondance bancaire : vérifiez les
                règlements en attente ou les erreurs de saisie.
              </p>
            </header>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Date</th>
                  <th className="px-4 py-2.5 font-medium">Libellé</th>
                  <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Journal</th>
                  <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Compte</th>
                  <th className="px-4 py-2.5 text-right font-medium">Montant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ecsLibres
                  .filter((e) => e.journal !== "BQ")
                  .map((e) => (
                    <tr key={e.id} className="hover:bg-muted/30">
                      <td className="px-4 py-3 text-muted-foreground">{e.date}</td>
                      <td className="px-4 py-3">
                        <div className="font-medium">{e.libelle}</div>
                        {e.tiers && <div className="text-xs text-muted-foreground">{e.tiers}</div>}
                      </td>
                      <td className="hidden px-4 py-3 sm:table-cell">{e.journal}</td>
                      <td className="hidden px-4 py-3 sm:table-cell">{e.compte}</td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums">
                        {euroFr(e.montant)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </section>
        )}
      </div>

      {/* Panneau latéral de détail */}
      <SidePanel
        open={detail !== null}
        onClose={() => setDetail(null)}
        title="Détail du rapprochement"
      >
        {detail && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Opération bancaire
              </h3>
              <div className="mt-2 rounded-lg border border-border p-3">
                <div className="text-sm font-medium">{detail.op.libelle}</div>
                <div className="mt-1 text-xs text-muted-foreground">{detail.op.date}</div>
                <div className="mt-2 text-lg font-semibold tabular-nums">
                  {euroFr(detail.op.montant)}
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <ArrowLeftRight className="size-5 text-primary" />
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Écriture comptable
              </h3>
              <div className="mt-2 rounded-lg border border-border p-3">
                <div className="text-sm font-medium">{detail.ec.libelle}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {detail.ec.date} · Journal {detail.ec.journal} · Compte {detail.ec.compte}
                </div>
                <div className="mt-2 text-lg font-semibold tabular-nums">
                  {euroFr(detail.ec.montant)}
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-muted/50 p-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Écart</span>
                <span className="font-semibold">
                  {euroFr(Math.abs(detail.op.montant - detail.ec.montant))}
                </span>
              </div>
              <div className="mt-1 flex justify-between">
                <span className="text-muted-foreground">Statut</span>
                <span className={`font-semibold ${detail.valide ? "text-success" : "text-warning"}`}>
                  {detail.valide ? "Validée" : "À valider"}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {!detail.valide && (
                <button
                  onClick={() => {
                    valider(detail.op.id);
                    setDetail((d) => (d ? { ...d, valide: true } : d));
                  }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  <Check className="size-4" /> Valider
                </button>
              )}
              <button
                onClick={() => annuler(detail.op.id)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-destructive/40 px-4 py-2 text-sm font-semibold text-destructive hover:bg-destructive/5"
              >
                <Unlink className="size-4" /> Annuler le rapprochement
              </button>
            </div>
            <button
              onClick={() => setDetail(null)}
              className="flex w-full items-center justify-center gap-1.5 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              <X className="size-4" /> Fermer
            </button>
          </div>
        )}
      </SidePanel>
    </AppShell>
  );
}
