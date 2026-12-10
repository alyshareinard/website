import type { Drink } from './types';

// Seed data used until (or if) the Supabase `drinks` table can't be reached.
const d = (name: string, percent: number | null): Drink => ({ name, percent });

export const DEFAULT_DRINKS: Drink[] = [
  // Les doux
  d('El Blanco Bio', 36),
  d('Blanc Vegan Bio', 36),
  d('Papocrillo', null),
  d('Vanille', 38),
  d('Désirs Intenses', 40),
  d('Costa Rica', 40),
  d('Bolivia', 45),
  d('Honoré de BALZAC', 49),
  d('Masala Créole', 49),
  // Et les moins doux
  d("Éclat d'orange Bio", 63),
  d('Fuego Maya Bio', 63),
  d('Nasca Bio', 63),
  d('Cusco Noir Bio', 63),
  // Les corsés
  d('Terre de Gingembre', 64),
  d('St‑Georges', 65),
  d('Maracaibo', 65),
  d('Havana', 65),
  d('Sambirano', 68),
  d('Sauvage Bolivie', 68),
  // Et les plus corsés
  d('Arriba', 72),
  d('Domencia Bio', 74),
  d('Uganda', 75),
  d('Sauvage Cru Pérou Bio', 75),
  d('Pérou Grand Cru Bio', 85),
  d('Grand Cru', 88),
];
