import { SEARCH_ITEMS, type SearchItem } from './search-data';

/**
 * Normalize user input and aliases.
 *
 * Examples:
 * "Kacchi Biryani" -> "kacchibiryani"
 * "কালা ভুনা" -> "কালাভুনা"
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[\s\p{P}\p{S}_]+/gu, '')
    .trim();
}

/**
 * Calculate Levenshtein edit distance.
 *
 * Measures how many character insertions,
 * deletions, or substitutions are needed.
 */
function levenshteinDistance(first: string, second: string): number {
  if (first === second) return 0;

  if (first.length === 0) return second.length;

  if (second.length === 0) return first.length;

  let previousRow = Array.from({ length: second.length + 1 }, (_, index) => index);

  for (let i = 0; i < first.length; i++) {
    const currentRow: number[] = [i + 1];

    for (let j = 0; j < second.length; j++) {
      const insertion = currentRow[j] + 1;
      const deletion = previousRow[j + 1] + 1;

      const substitution = previousRow[j] + (first[i] === second[j] ? 0 : 1);

      currentRow.push(Math.min(insertion, deletion, substitution));
    }

    previousRow = currentRow;
  }

  return previousRow[second.length];
}

/**
 * Score a single alias against the user query.
 */
function scoreAlias(query: string, alias: string): number {
  const normalizedAlias = normalizeSearchText(alias);

  if (!normalizedAlias) {
    return 0;
  }

  // Exact match
  if (query === normalizedAlias) {
    return 100;
  }

  // Prefix match
  if (normalizedAlias.startsWith(query)) {
    return 92;
  }

  // Partial match
  if (normalizedAlias.includes(query)) {
    return 86;
  }

  // User typed a longer version of an alias.
  if (query.includes(normalizedAlias)) {
    return 74;
  }

  // Fuzzy matching should not run for very short queries.
  if (query.length < 4 || normalizedAlias.length < 4) {
    return 0;
  }

  const distance = levenshteinDistance(query, normalizedAlias);

  const maxLength = Math.max(query.length, normalizedAlias.length);

  const allowedDistance = maxLength <= 5 ? 1 : maxLength <= 9 ? 2 : 3;

  if (distance <= allowedDistance && distance / maxLength <= 0.28) {
    return Math.max(55, 75 - distance * 8);
  }

  return 0;
}

/**
 * Calculate the best matching score for an item.
 */
function scoreSearchItem(query: string, item: SearchItem): number {
  const searchableValues = [
    item.nameBn,
    item.nameEn,
    item.subtitleBn,
    item.subtitleEn,
    ...item.aliases,
  ];

  return Math.max(...searchableValues.map(value => scoreAlias(query, value)));
}

/**
 * Get matching suggestions.
 *
 * Search supports:
 * - Bangla
 * - English
 * - Banglish aliases
 * - Common spelling mistakes
 * - Partial words
 */
export function getSearchSuggestions(rawQuery: string, limit = 8): SearchItem[] {
  const query = normalizeSearchText(rawQuery);

  if (query.length === 0) {
    return [];
  }

  if (!Number.isInteger(limit) || limit < 1) {
    return [];
  }

  const rankedResults = SEARCH_ITEMS.map(item => ({
    item,
    score: scoreSearchItem(query, item),
  }))
    .filter(result => result.score >= 55)
    .sort((first, second) => {
      if (second.score !== first.score) {
        return second.score - first.score;
      }

      // When scores tie, show foods before categories
      // and locations.
      const priority = {
        food: 0,
        category: 1,
        location: 2,
      };

      return priority[first.item.type] - priority[second.item.type];
    });

  return rankedResults.slice(0, limit).map(result => result.item);
}
