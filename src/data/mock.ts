export const euro = (n: number) =>
  new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) +
  " €";

export const kpis = {
  solde: 49772.74,
  encaissements: 1355.6,
  decaissements: 1003.62,
  totalFacture: 460,
  encoursClient: 100,
  transactionsNonJustifiees: 18,
  facturesEnRetard: 27.6,
};

export type Transaction = {
  id: string;
  date: string;
  libelle: string;
  montant: number;
  tiers?: string;
  justifiee: boolean;
};

export const transactions: Transaction[] = [
  { id: "29090104855749000", date: "13 août 2024", libelle: "Prélèvement SNCF", montant: -39, tiers: "SNCF", justifiee: false },
  { id: "t2", date: "10 août 2024", libelle: "Virement reçu", montant: 100, justifiee: false },
  { id: "t3", date: "10 août 2024", libelle: "Virement reçu", montant: 200, justifiee: false },
  { id: "t4", date: "10 août 2024", libelle: "Virement reçu", montant: 500, justifiee: false },
  { id: "t5", date: "10 août 2024", libelle: "Virement émis", montant: -200, justifiee: false },
  { id: "t6", date: "10 août 2024", libelle: "Virement émis", montant: -150, justifiee: false },
  { id: "t7", date: "10 août 2024", libelle: "Virement reçu", montant: 320, justifiee: false },
  { id: "t8", date: "8 août 2024", libelle: "Billet train", montant: -31.3, tiers: "SNCF", justifiee: false },
  { id: "t9", date: "8 août 2024", libelle: "Fournitures bureau", montant: -92.8, tiers: "Bureau Vallée", justifiee: false },
  { id: "t10", date: "5 août 2024", libelle: "Abonnement logiciel", montant: -49.9, tiers: "Figma", justifiee: true },
  { id: "t11", date: "2 août 2024", libelle: "Règlement client AIRFILTIS", montant: 216, tiers: "AIRFILTIS", justifiee: true },
  { id: "t12", date: "1 août 2024", libelle: "Loyer bureaux", montant: -1200, tiers: "SCI Vendôme", justifiee: true },
];

export type Statut = "Encaissée" | "À venir" | "À traiter" | "En retard";

export type FactureClient = {
  numero: string;
  client: string;
  emission: string;
  echeance: string;
  montant: number;
  restant: number;
  statut: Statut;
};

export const facturesClients: FactureClient[] = [
  { numero: "FA-2024-08-6", client: "AIRFILTIS", emission: "6 août 2024", echeance: "5 sept. 2024", montant: 216, restant: 216, statut: "Encaissée" },
  { numero: "FA-2024-08-5", client: "ADLTP 81", emission: "2 août 2024", echeance: "1 sept. 2024", montant: 120, restant: 120, statut: "À venir" },
  { numero: "FA-2024-08-4", client: "ACS DIFFUSION", emission: "1 août 2024", echeance: "31 août 2024", montant: 216, restant: 216, statut: "Encaissée" },
  { numero: "FA00012 (Import)", client: "CRISTAL FACILITY MANAGEMENT", emission: "26 juil. 2024", echeance: "30 sept. 2024", montant: 23187.48, restant: 23187.48, statut: "À traiter" },
  { numero: "FA-2024-07-2", client: "GH DRIVER 2", emission: "25 juil. 2024", echeance: "24 août 2024", montant: 216, restant: 216, statut: "Encaissée" },
  { numero: "FA00010 (Import)", client: "Deutschland's Bijoux", emission: "25 juil. 2024", echeance: "25 juil. 2024", montant: 33.12, restant: 33.12, statut: "En retard" },
  { numero: "FA-2024-07-3", client: "AEC", emission: "25 juil. 2024", echeance: "24 août 2024", montant: 216, restant: 216, statut: "À venir" },
  { numero: "FA-2024-07-1", client: "2 EI", emission: "24 juil. 2024", echeance: "23 août 2024", montant: 129.6, restant: 0, statut: "Encaissée" },
];

export const facturesClientsKpi = { caFacture: 955.6, caEncaisse: 648, enRetard: 27.6 };

export type FactureFournisseur = {
  numero: string;
  tiers: string;
  emission: string;
  compte: string;
  tauxTva: string;
  montant: number;
  source: string;
  statut: "Pré-traitée" | "À traiter" | "Validée";
};

export const facturesFournisseurs: FactureFournisseur[] = [
  { numero: "FC-8841", tiers: "OVH", emission: "12 août 2024", compte: "606300", tauxTva: "20 %", montant: 71.88, source: "E-mail", statut: "Pré-traitée" },
  { numero: "F-2024-556", tiers: "Bureau Vallée", emission: "8 août 2024", compte: "606400", tauxTva: "20 %", montant: 92.8, source: "Import", statut: "À traiter" },
  { numero: "SNCF-9921", tiers: "SNCF", emission: "8 août 2024", compte: "625100", tauxTva: "10 %", montant: 31.3, source: "E-mail", statut: "Pré-traitée" },
  { numero: "FIG-2024-08", tiers: "Figma", emission: "5 août 2024", compte: "651000", tauxTva: "Autoliquidation", montant: 49.9, source: "Connecteur", statut: "Validée" },
  { numero: "SCI-08", tiers: "SCI Vendôme", emission: "1 août 2024", compte: "613200", tauxTva: "Aucune", montant: 1200, source: "Import", statut: "Validée" },
];

export type Compte = {
  banque: string;
  connectee: boolean;
  comptes: { nom: string; type?: string; solde?: number; synchro?: string }[];
};

export const banques: Compte[] = [
  {
    banque: "Crédit Agricole",
    connectee: true,
    comptes: [{ nom: "compte test", type: "Compte courant", solde: 49772.74, synchro: "Il y a 32 minutes" }],
  },
  {
    banque: "Banque Populaire",
    connectee: false,
    comptes: [{ nom: "BP 1" }, { nom: "BP crescendo" }],
  },
  {
    banque: "Autre",
    connectee: false,
    comptes: [{ nom: "banque dupuy" }],
  },
];
