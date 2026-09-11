import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";

export const Route = createFileRoute("/rapports")({
  head: () => ({
    meta: [
      { title: "Rapports comptables — Pennylane" },
      { name: "description", content: "Bilan, compte de résultat et grand livre générés automatiquement." },
      { property: "og:title", content: "Rapports comptables — Pennylane" },
      { property: "og:description", content: "Bilan, compte de résultat et grand livre." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PlaceholderPage
      title="Rapports comptables"
      description="Bilan, compte de résultat, balance et grand livre mis à jour en continu."
    />
  ),
});
