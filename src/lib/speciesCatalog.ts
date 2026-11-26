export interface SpeciesRecord {
  id: string;
  commonName: string;
  scientificName: string;
  biome: string;
  weightRange: string;
  rodPowerLb: [number, number];
  habitat: string;
  primaryLures: string;
  diagnosticTip: string;
  biologyAndLaw: string;
}

export interface PaginatedSpeciesResult {
  items: SpeciesRecord[];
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
    query?: string;
    letter?: string;
    page?: number;
    pageSize?: number;
  }
): PaginatedSpeciesResult {
  const sorted = sortSpeciesAlphabetically(allSpecies);
  const biome = options.biome && options.biome !== 'Todas' ? options.biome : null;
  const query = (options.query ?? '').trim().toLowerCase();
  const letter = options.letter && options.letter !== 'Todas' ? options.letter.toUpperCase() : null;
  const pageSize = Math.max(1, Math.floor(options.pageSize ?? 6));

  const biomeFiltered = sorted.filter((sp) => {
    if (biome && sp.biome !== biome) return false;
    if (query) {
      const hay = `${sp.commonName} ${sp.scientificName} ${sp.habitat} ${sp.primaryLures}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const availableLetters = Array.from(
    new Set(biomeFiltered.map((sp) => normalizeInitialLetter(sp.commonName)))
  ).sort((a, b) => a.localeCompare(b, 'pt-BR'));

  const filtered = letter
    ? biomeFiltered.filter((sp) => normalizeInitialLetter(sp.commonName) === letter)
    : biomeFiltered;

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, Math.floor(options.page ?? 1)), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    totalItems,
    page: safePage,
    pageSize,
    totalPages,
    availableLetters,
  };
}
