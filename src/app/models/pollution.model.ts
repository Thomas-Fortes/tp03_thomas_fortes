export interface Pollution {
  id?: number;
  titre: string;
  type: string;
  description: string;
  dateObservation: string;
  lieu: string;
  latitude: number;
  longitude: number;
  photoUrl?: string;
}

export const TYPES_POLLUTION = [
  'Déchets sauvages',
  'Pollution de l\'eau',
  'Pollution de l\'air',
  'Nuisance sonore',
  'Pollution du sol',
  'Autre'
];