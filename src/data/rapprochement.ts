export const euroFr = (n: number) =>
  new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) +
  " €";

export type OperationBancaire = {
  id: string;
  date: string;
  libelle: string;
  tiers?: string;
  montant: number;
};

export type EcritureComptable = {
  id: string;
  date: string;
  journal: string;
  compte: string;
  libelle: string;
  tiers?: string;
  montant: number;
};

export const operationsBancaires: OperationBancaire[] = [
  { id: "op1", date: "13 août 2024", libelle: "Prélèvement SNCF", tiers: "SNCF", montant: -39 },
  { id: "op2", date: "10 août 2024", libelle: "Virement reçu AIRFILTIS", tiers: "AIRFILTIS", montant: 216 },
  { id: "op3", date: "10 août 2024", libelle: "Virement reçu ACS DIFFUSION", tiers: "ACS DIFFUSION", montant: 216 },
  { id: "op4", date: "10 août 2024", libelle: "Virement émis Bureau Vallée", tiers: "Bureau Vallée", montant: -92.8 },
  { id: "op5", date: "8 août 2024", libelle: "Carte Billet train", tiers: "SNCF", montant: -31.3 },
  { id: "op6", date: "5 août 2024", libelle: "Prélèvement Figma", tiers: "Figma", montant: -49.9 },
  { id: "op7", date: "2 août 2024", libelle: "Virement reçu 2 EI", tiers: "2 EI", montant: 129.6 },
  { id: "op8", date: "1 août 2024", libelle: "Prélèvement Loyer SCI Vendôme", tiers: "SCI Vendôme", montant: -1200 },
  { id: "op9", date: "29 juil. 2024", libelle: "Frais bancaires", montant: -12.5 },
  { id: "op10", date: "26 juil. 2024", libelle: "Virement reçu GH DRIVER 2", tiers: "GH DRIVER 2", montant: 216 },
];

export const ecrituresComptables: EcritureComptable[] = [
  { id: "ec1", date: "13 août 2024", journal: "BQ", compte: "625100", libelle: "SNCF — déplacement", tiers: "SNCF", montant: -39 },
  { id: "ec2", date: "10 août 2024", journal: "BQ", compte: "411000", libelle: "Règlement FA-2024-08-6", tiers: "AIRFILTIS", montant: 216 },
  { id: "ec3", date: "10 août 2024", journal: "BQ", compte: "411000", libelle: "Règlement FA-2024-08-4", tiers: "ACS DIFFUSION", montant: 216 },
  { id: "ec4", date: "10 août 2024", journal: "BQ", compte: "401000", libelle: "Règlement F-2024-556", tiers: "Bureau Vallée", montant: -92.8 },
  { id: "ec5", date: "5 août 2024", journal: "BQ", compte: "651000", libelle: "Abonnement Figma", tiers: "Figma", montant: -49.9 },
  { id: "ec6", date: "2 août 2024", journal: "BQ", compte: "411000", libelle: "Règlement FA-2024-07-1", tiers: "2 EI", montant: 129.6 },
  { id: "ec7", date: "1 août 2024", journal: "BQ", compte: "401000", libelle: "Loyer août 2024", tiers: "SCI Vendôme", montant: -1200 },
  { id: "ec8", date: "26 juil. 2024", journal: "BQ", compte: "411000", libelle: "Règlement FA-2024-07-2", tiers: "GH DRIVER 2", montant: 216 },
  // Non rapprochées (pas d'opération bancaire correspondante)
  { id: "ec9", date: "24 juil. 2024", journal: "VT", compte: "411000", libelle: "Facture FA-2024-07-3", tiers: "AEC", montant: 216 },
  { id: "ec10", date: "22 juil. 2024", journal: "AC", compte: "401000", libelle: "Facture OVH FC-8841", tiers: "OVH", montant: -71.88 },
];
