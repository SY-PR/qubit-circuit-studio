import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";

export const Route = createFileRoute("/analytique")({
  head: () => ({
    meta: [
      { title: "Analytique — Pennylane" },
      { name: "description", content: "Analysez votre activité par catégorie, projet ou centre de coûts." },
      { property: "og:title", content: "Analytique — Pennylane" },
      { property: "og:description", content: "Analyse par catégorie, projet ou centre de coûts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PlaceholderPage
      title="Analytique"
      description="Ventilez vos écritures par axe analytique pour piloter la rentabilité."
    />
  ),
});
