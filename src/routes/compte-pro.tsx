import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";

export const Route = createFileRoute("/compte-pro")({
  head: () => ({
    meta: [
      { title: "Compte Pro — Pennylane" },
      { name: "description", content: "Votre compte professionnel : cartes, virements et encaissements." },
      { property: "og:title", content: "Compte Pro — Pennylane" },
      { property: "og:description", content: "Cartes, virements et encaissements du compte professionnel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PlaceholderPage
      title="Compte Pro"
      description="Cartes, virements et encaissements gérés directement depuis votre espace."
    />
  ),
});
