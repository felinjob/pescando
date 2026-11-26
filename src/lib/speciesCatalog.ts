export type SpeciesLegalRegime = 'liberada' | 'defeso-slot' | 'cr-obrigatorio' | 'proibida';

export interface SpeciesRecord {
  id: string;
  commonName: string;
  scientificName: string;
  biome: 'Água Doce' | 'Estuário & Costão' | 'Oceânico' | string;
  stage?: string;
  huntingArchetype?: string;
  legalRegime?: SpeciesLegalRegime;
  legalBadge?: string;
  sizeSlot?: string;
  dontConfuseWith?: {
    speciesId: string;
    label: string;
  };
  weightRange: string;
  rodPowerLb: [number, number];
  habitat: string;
  primaryLures: string;
  diagnosticTip: string;
  biologyAndLaw: string;
}

export interface PaginatedSpeciesResult {
  items: SpeciesRecord[];
  allFiltered: SpeciesRecord[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
  availableLetters: string[];
}

export function normalizeInitialLetter(name: string): string {
  const clean = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toUpperCase();
  return clean ? clean[0] : '#';
}

export function sortSpeciesAlphabetically(list: SpeciesRecord[]): SpeciesRecord[] {
  return [...list].sort((a, b) =>
    a.commonName.localeCompare(b.commonName, 'pt-BR', { sensitivity: 'base' })
  );
}

export function filterAndPaginateSpecies(
  allSpecies: SpeciesRecord[],
  options: {
    biome?: string;
    legalRegime?: string;
    query?: string;
    letter?: string;
    page?: number;
    pageSize?: number;
  }
): PaginatedSpeciesResult {
  const sorted = sortSpeciesAlphabetically(allSpecies);
  const biome = options.biome && options.biome !== 'Todas' ? options.biome : null;
  const legalRegime =
    options.legalRegime && options.legalRegime !== 'Todos' ? options.legalRegime : null;
  const query = (options.query ?? '').trim().toLowerCase();
  const letter = options.letter && options.letter !== 'Todas' ? options.letter.toUpperCase() : null;
  const pageSize = Math.max(1, Math.floor(options.pageSize ?? 9));

  const preLetterFiltered = sorted.filter((sp) => {
    if (biome && sp.biome !== biome) return false;
    if (legalRegime && sp.legalRegime !== legalRegime) return false;
    if (query) {
      const hay =
        `${sp.commonName} ${sp.scientificName} ${sp.habitat} ${sp.primaryLures} ${sp.stage ?? ''} ${sp.legalBadge ?? ''}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const availableLetters = Array.from(
    new Set(preLetterFiltered.map((sp) => normalizeInitialLetter(sp.commonName)))
  ).sort((a, b) => a.localeCompare(b, 'pt-BR'));

  const filtered = letter
    ? preLetterFiltered.filter((sp) => normalizeInitialLetter(sp.commonName) === letter)
    : preLetterFiltered;

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, Math.floor(options.page ?? 1)), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    allFiltered: filtered,
    totalItems,
    page: safePage,
    pageSize,
    totalPages,
    availableLetters,
  };
}
