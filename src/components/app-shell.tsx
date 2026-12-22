import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  Bell,
  ChevronDown,
  CreditCard,
  FileText,
  FolderClosed,
  Home,
  LineChart,
  Megaphone,
  Menu,
  MoreHorizontal,
  PenLine,
  Receipt,
  ScanEye,
  Settings,
  ShoppingCart,
  Landmark,
  Euro,
  BarChart4,
  Search,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

const gestionNav = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/transactions", label: "Transactions", icon: Landmark },
  { to: "/rapprochement", label: "Rapprochement", icon: ArrowLeftRight },
  { to: "/compte-pro", label: "Compte Pro", icon: CreditCard },
  { to: "/factures-fournisseurs", label: "Achats", icon: ShoppingCart },
  { to: "/factures-clients", label: "Ventes", icon: Receipt },
  { to: "/devis", label: "Devis", icon: FileText },
  { to: "/analytique", label: "Analytique", icon: LineChart },
  { to: "/rapports", label: "Rapports comptables", icon: FileText },
  { to: "/connexions-bancaires", label: "Paramètres", icon: Settings },
] as const;

const comptaNav = [
  { to: "/saisie", label: "Saisie", icon: PenLine },
  { to: "/revision", label: "Révision", icon: ScanEye },
  { to: "/fiscalite", label: "Fiscalité", icon: Euro },
  { to: "/etats-financiers", label: "États financiers", icon: BarChart4 },
  { to: "/dossier-client", label: "Dossier du client", icon: FolderClosed },
] as const;

const comptaPaths = comptaNav.map((n) => n.to) as readonly string[];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const compta = comptaPaths.includes(pathname);
  const nav = compta ? comptaNav : gestionNav;

  return (
    <div
      className="flex h-full w-64 shrink-0 flex-col px-3 py-4 text-sidebar-foreground"
      style={{ background: "var(--gradient-sidebar)" }}
    >
      <div className="flex items-center gap-2 px-2 pb-5">
        <span className="grid size-7 place-items-center rounded-full border-2 border-sidebar-foreground/80">
          <span className="size-2.5 rounded-full bg-sidebar-foreground/90" />
        </span>
        <span className="text-lg font-semibold tracking-tight">pennylane</span>
      </div>

      <div className="mx-2 mb-4 grid grid-cols-2 rounded-md bg-sidebar-foreground/10 p-0.5 text-xs">
        <button
          onClick={() => {
            navigate({ to: "/saisie" });
            onNavigate?.();
          }}
          className={
            compta
              ? "rounded-[5px] bg-card py-1.5 font-semibold text-brand-deep"
              : "rounded-[5px] py-1.5 font-medium text-sidebar-foreground/80"
          }
        >
          Comptabilité
        </button>
        <button
          onClick={() => {
            navigate({ to: "/" });
            onNavigate?.();
          }}
          className={
            compta
              ? "rounded-[5px] py-1.5 font-medium text-sidebar-foreground/80"
              : "rounded-[5px] bg-card py-1.5 font-semibold text-brand-deep"
          }
        >
          Gestion
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5">
        {nav.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/85 hover:bg-sidebar-foreground/10"
              }`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
        {!compta && (
          <button className="mt-1 flex items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground/85 hover:bg-sidebar-foreground/10">
            <MoreHorizontal className="size-4" />
            Plus
          </button>
        )}
      </nav>

      <div className="flex items-center gap-2 px-3 pt-4 text-xs text-sidebar-foreground/70">
        <Search className="size-3.5" />
        Recherche rapide
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden md:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-card px-4 py-2.5">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="md:hidden" aria-label="Ouvrir le menu">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-64 border-0 p-0">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-2">
            <span className="hidden items-center gap-2 rounded-md border border-border px-2.5 py-1 text-xs font-medium sm:flex">
              <span className="grid size-4 place-items-center rounded bg-primary/10 text-[9px] font-bold text-primary">
                BI
              </span>
              BLC -...
            </span>
            <span className="flex min-w-0 items-center gap-2 rounded-md border border-border px-2.5 py-1 text-xs font-medium">
              <span className="truncate">#01 SANDBOX MAX...</span>
              <span className="hidden rounded bg-accent px-1.5 py-0.5 text-[10px] font-semibold text-accent-foreground sm:inline">
                Premium internalisé
              </span>
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Megaphone className="hidden size-4 text-muted-foreground sm:block" />
            <span className="relative">
              <Bell className="size-4 text-muted-foreground" />
              <span className="absolute -right-1 -top-1 grid size-3.5 place-items-center rounded-full bg-warning text-[9px] font-bold text-warning-foreground">
                2
              </span>
            </span>
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              MM
            </span>
          </div>
        </header>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
