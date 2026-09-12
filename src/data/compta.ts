export const euroFr = (n: number) =>
  new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

export type LigneEtat = { poste: string; valeur: number | null; fort?: boolean; total?: boolean };

export const compteResultat: LigneEtat[] = [
  { poste: "Produits d'exploitation", valeur: null, fort: true },
  { poste: "Vente de marchandises", valeur: null },
  { poste: "Production vendue de biens", valeur: null },
  { poste: "Production vendue de services", valeur: 925758.49 },
  { poste: "MONTANT NET DU CHIFFRE D'AFFAIRES", valeur: 925758.49, fort: true },
  { poste: "Production stockée", valeur: null },
  { poste: "Production immobilisée", valeur: null },
  { poste: "Subventions d'exploitation", valeur: null },
  { poste: "Reprises sur provisions et amortissements", valeur: 21098.04 },
  { poste: "Autres produits", valeur: 1.18 },
  { poste: "TOTAL PRODUITS D'EXPLOITATION (I)", valeur: 946857.71, total: true },
  { poste: "Charges d'exploitation", valeur: null, fort: true },
  { poste: "Achats de marchandises", valeur: 32.44 },
  { poste: "Achats de matières premières et autres approvisionnements", valeur: 68676.39 },
  { poste: "Autres achats et charges externes", valeur: 210917.35 },
  { poste: "Impôts, taxes et versements assimilés", valeur: 4354.08 },
  { poste: "Salaires et traitements", valeur: 343254.6 },
  { poste: "TOTAL CHARGES D'EXPLOITATION (II)", valeur: 775534.9, total: true },
  { poste: "RÉSULTAT D'EXPLOITATION (I - II)", valeur: 171322.81, total: true },
];

export const bilanActif = [
  { poste: "Capital souscrit non appelé (I)", brut: 0, amort: 0 },
  { poste: "Immobilisations incorporelles", brut: null, amort: null, fort: true },
  { poste: "Frais d'établissement", brut: 0, amort: 0 },
  { poste: "Frais de recherche et de développement", brut: 0, amort: 0 },
  { poste: "Concessions, brevets, licences, marques", brut: 0, amort: 0 },
  { poste: "Fonds commercial", brut: 6097.96, amort: 0 },
  { poste: "Autres immobilisations incorporelles", brut: 0, amort: 0 },
  { poste: "Immobilisations corporelles", brut: null, amort: null, fort: true },
  { poste: "Terrains", brut: 0, amort: 0 },
  { poste: "Constructions", brut: 0, amort: 0 },
  { poste: "Installations techniques, matériel et outillage", brut: 1005873.92, amort: 675046.96 },
  { poste: "Autres immobilisations corporelles", brut: 475939.69, amort: 322635.74 },
  { poste: "Immobilisations corporelles en cours", brut: 0, amort: 0 },
] as { poste: string; brut: number | null; amort: number | null; fort?: boolean }[];

export const bilanPassif = [
  { poste: "Capital", valeur: 50000 },
  { poste: "Primes d'émission, de fusion, d'apport", valeur: 0 },
  { poste: "Écarts de réévaluation", valeur: 0 },
  { poste: "Écarts d'équivalence", valeur: 0 },
  { poste: "Réserves", valeur: null, fort: true },
  { poste: "Réserve légale", valeur: 10000 },
  { poste: "Réserves statutaires ou contractuelles", valeur: 0 },
  { poste: "Réserves réglementées", valeur: 0 },
  { poste: "Réserves indisponibles", valeur: 0 },
  { poste: "Autres réserves", valeur: 662195.2 },
  { poste: "Report à nouveau", valeur: 12297.62 },
  { poste: "Résultat de l'exercice", valeur: 171322.81 },
] as { poste: string; valeur: number | null; fort?: boolean }[];

export type LigneSig = {
  poste: string;
  n: number;
  caN: string;
  n1: number;
  caN1: string;
  variation: number;
  variationPct: string;
  fort?: boolean;
};

export const sig: LigneSig[] = [
  { poste: "CHIFFRE D'AFFAIRES", n: 441887, caN: "+100%", n1: 1868357, caN1: "+100%", variation: -1426470, variationPct: "-76%", fort: true },
  { poste: "+ Ventes de marchandises", n: 0, caN: "+100%", n1: 0, caN1: "+100%", variation: 0, variationPct: "+0%" },
  { poste: "- Coûts d'achat des marchandises vendues", n: 0, caN: "", n1: -32, caN1: "", variation: 32, variationPct: "-100%" },
  { poste: "MARGE COMMERCIALE", n: 0, caN: "", n1: -32, caN1: "", variation: 32, variationPct: "-100%", fort: true },
  { poste: "+ Production vendue", n: 441887, caN: "+100%", n1: 1868357, caN1: "+100%", variation: -1426470, variationPct: "-76%" },
  { poste: "+ Production stockée ou destockage", n: 0, caN: "+0%", n1: 0, caN1: "+0%", variation: 0, variationPct: "+0%" },
  { poste: "PRODUCTION DE L'EXERCICE", n: 441887, caN: "+100%", n1: 1868357, caN1: "+100%", variation: -1426470, variationPct: "-76%", fort: true },
  { poste: "- MP, approvisionnements consommés", n: -27882, caN: "-6%", n1: -167017, caN1: "-9%", variation: 139135, variationPct: "-83%" },
  { poste: "- Sous traitance directe", n: -5744, caN: "-1%", n1: -153377, caN1: "-8%", variation: 147633, variationPct: "-96%" },
  { poste: "MARGE BRUTE DE PRODUCTION", n: 408261, caN: "+92%", n1: 1547962, caN1: "+83%", variation: -1139702, variationPct: "-74%", fort: true },
  { poste: "- Autres achats", n: -18055, caN: "-4%", n1: -82906, caN1: "-4%", variation: 64851, variationPct: "-78%" },
  { poste: "- Charges externes", n: -151764, caN: "-34%", n1: -928299, caN1: "-50%", variation: 776535, variationPct: "-84%" },
  { poste: "VALEUR AJOUTÉE", n: 238441, caN: "+54%", n1: 536725, caN1: "+29%", variation: -298284, variationPct: "-56%", fort: true },
  { poste: "- Impôts, taxes et versements assimilés", n: -56, caN: "", n1: -23175, caN1: "-1%", variation: 23119, variationPct: "-100%" },
  { poste: "- Charges de personnel", n: -88427, caN: "-20%", n1: -342089, caN1: "-18%", variation: 253662, variationPct: "-74%" },
  { poste: "RÉSULTAT NET", n: 171323, caN: "+39%", n1: 1795000, caN1: "+96%", variation: -1623677, variationPct: "-90%", fort: true },
];

export const declarations = [
  { id: "mes-declarations", label: "Mes déclarations", group: 0 },
  { id: "statut", label: "Statut des télédéclarations", group: 0 },
  { id: "tva-declarations", label: "TVA - Déclarations", group: 1 },
  { id: "tva-remboursement", label: "TVA - Demande de remboursement", group: 1 },
  { id: "tva-acompte", label: "TVA - Acompte (CA12)", group: 1 },
  { id: "liasse", label: "Liasse fiscale", group: 2 },
  { id: "is-acompte", label: "IS - Acompte (2571)", group: 3 },
  { id: "is-solde", label: "IS - Solde (2572)", group: 3 },
  { id: "cvae-acompte", label: "CVAE - Acompte (1329 AC)", group: 4, external: true },
  { id: "cvae-solde", label: "CVAE - Solde (1329 DEF)", group: 4 },
  { id: "pfu", label: "PFU (RCM 2777)", group: 5 },
  { id: "ifu", label: "IFU (2561)", group: 5 },
  { id: "das2", label: "DAS2 - Honoraires", group: 5 },
  { id: "decloyer", label: "Decloyer", group: 5 },
];

export type EcritureSaisie = {
  date: string;
  journal: string;
  piece: string;
  libelle: string;
  compte: string;
  debit: number;
  credit: number;
};

export const ecritures: EcritureSaisie[] = [
  { date: "13 août 2024", journal: "AC", piece: "FC-8841", libelle: "OVH - hébergement", compte: "606300", debit: 59.9, credit: 0 },
  { date: "13 août 2024", journal: "AC", piece: "FC-8841", libelle: "TVA déductible", compte: "445660", debit: 11.98, credit: 0 },
  { date: "13 août 2024", journal: "AC", piece: "FC-8841", libelle: "OVH", compte: "401OVH", debit: 0, credit: 71.88 },
  { date: "10 août 2024", journal: "BQ", piece: "REL-0810", libelle: "Virement reçu", compte: "512000", debit: 500, credit: 0 },
  { date: "8 août 2024", journal: "AC", piece: "SNCF-9921", libelle: "Déplacement SNCF", compte: "625100", debit: 28.45, credit: 0 },
  { date: "1 août 2024", journal: "AC", piece: "SCI-08", libelle: "Loyer bureaux", compte: "613200", debit: 1200, credit: 0 },
];

export const revisionCycles = [
  { cycle: "A - Capitaux propres", avancement: 100, anomalies: 0, responsable: "MM" },
  { cycle: "B - Immobilisations", avancement: 80, anomalies: 2, responsable: "MM" },
  { cycle: "C - Stocks", avancement: 40, anomalies: 1, responsable: "AL" },
  { cycle: "D - Tiers", avancement: 65, anomalies: 5, responsable: "AL" },
  { cycle: "E - Trésorerie", avancement: 100, anomalies: 0, responsable: "MM" },
  { cycle: "F - Charges & produits", avancement: 25, anomalies: 3, responsable: "MM" },
];

export const documentsClient = [
  { nom: "Statuts société.pdf", categorie: "Juridique", maj: "12 mars 2024", taille: "1,2 Mo" },
  { nom: "Kbis 2024.pdf", categorie: "Juridique", maj: "4 janv. 2024", taille: "180 Ko" },
  { nom: "Bail commercial.pdf", categorie: "Contrats", maj: "18 sept. 2023", taille: "2,6 Mo" },
  { nom: "Relevés bancaires août.zip", categorie: "Banque", maj: "2 sept. 2024", taille: "4,1 Mo" },
  { nom: "Liasse fiscale 2023.pdf", categorie: "Fiscal", maj: "30 avr. 2024", taille: "890 Ko" },
];
