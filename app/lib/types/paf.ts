// Définitions des types TypeScript pour les données PAF (Plan d'Action Financier)
// Contient les interfaces et types utilisés dans l'application

export interface PafData {
  // TODO: Définir la structure des données PAF
  id?: string;
}

export type PafStatus = 'draft' | 'active' | 'completed';
