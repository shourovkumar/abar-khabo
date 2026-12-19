import { SEARCH_ITEMS, type SearchItem } from './search-data';

/**
 * Normalize text before searching.
 *
 * Examples:
 * "Kacchi Biryani" -> "kacchibiryani"
 * "কালা ভুনা" -> "কালাভুনা"
 * "ময়মনসিংহ" -> "ময়মনসিংহ"
 * "২০০ টাকা" -> "200টাকা"
 */
export function normalizeSearchText(value: string): string {
  return (
    value
      .normalize('NFKC')
      .toLowerCase()

      // Remove invisible Unicode characters.
      .replace(/[\u200B-\u200F\uFEFF]/g, '')

      // Normalize common Bengali Unicode letter variations.
      .replace(/\u09AF\u09BC/g, '\u09DF')
      .replace(/\u09A1\u09BC/g, '\u09DC')
      .replace(/\u09A2\u09BC/g, '\u09DD')

      // Convert Bengali digits to English digits.
      .replace(/[০-৯]/g, digit => String(digit.charCodeAt(0) - 0x09e6))

      // Remove whitespace, punctuation and symbols.
      .replace(/[\s\p{P}\p{S}_]+/gu, '')
      .trim()
  );
}

/**
 * Convert strings into Unicode code-point arrays.
 *
 * This avoids treating UTF-16 surrogate pairs
 * as separate search characters.
 */
function toCharacters(value: string): string[] {
  return Array.from(value);
}

/**
 * Calculate Levenshtein edit distance.
 *
 * Measures insertions, deletions and substitutions
 * between two Unicode character sequences.
 */
function levenshteinDistance(first: string, second: string): number {
  const firstChars = toCharacters(first);
  const secondChars = toCharacters(second);

  if (firstChars.length === 0) {
    return secondChars.length;
  }

  if (secondChars.length === 0) {
    return firstChars.length;
  }

  let previousRow = Array.from({ length: secondChars.length + 1 }, (_, index) => index);

  for (let i = 0; i < firstChars.length; i++) {
    const currentRow: number[] = [i + 1];

    for (let j = 0; j < secondChars.length; j++) {
      const insertion = currentRow[j] + 1;
      const deletion = previousRow[j + 1] + 1;

      const substitution = previousRow[j] + (firstChars[i] === secondChars[j] ? 0 : 1);

      currentRow.push(Math.min(insertion, deletion, substitution));
    }

    previousRow = currentRow;
  }

  return previousRow[secondChars.length];
}

/**
 * Score a normalized alias against a normalized query.
 */
function scoreAlias(query: string, alias: string): number {
  const normalizedAlias = normalizeSearchText(alias);

  if (!normalizedAlias) {
    return 0;
  }

  // Exact match.
  if (query === normalizedAlias) {
    return 100;
  }

  // Prefix match.
  if (normalizedAlias.startsWith(query)) {
    return 92;
  }

  // Partial match.
  if (normalizedAlias.includes(query)) {
    return 86;
  }

  // The query contains a complete food, category or location name.
  // Useful for phrases such as "burger near me".
  if (query.includes(normalizedAlias)) {
    return 74;
  }

  // Avoid fuzzy matching very short queries.
  const queryLength = toCharacters(query).length;
  const aliasLength = toCharacters(normalizedAlias).length;

  if (queryLength < 4 || aliasLength < 4) {
    return 0;
  }

  const distance = levenshteinDistance(query, normalizedAlias);
  const maxLength = Math.max(queryLength, aliasLength);

  const allowedDistance = maxLength <= 5 ? 1 : maxLength <= 9 ? 2 : 3;

  if (distance <= allowedDistance && distance / maxLength <= 0.28) {
    return Math.max(55, 75 - distance * 8);
  }

  return 0;
}

/**
 * Calculate the best matching score for a search item.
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
 * Get ranked search suggestions.
 *
 * Supports:
 * - Bangla
 * - English
 * - Banglish aliases
 * - Common Bengali Unicode variations
 * - Bengali and English numerals
 * - Partial words
 * - Common spelling mistakes
 */
export function getSearchSuggestions(rawQuery: string, limit = 8): SearchItem[] {
  const query = normalizeSearchText(rawQuery);

  if (query.length === 0) {
    return [];
  }

  if (!Number.isInteger(limit) || limit < 1) {
    return [];
  }

  const priority: Record<SearchItem['type'], number> = {
    food: 0,
    category: 1,
    location: 2,
  };

  const rankedResults = SEARCH_ITEMS.map((item, index) => ({
    item,
    index,
    score: scoreSearchItem(query, item),
  }))
    .filter(result => result.score >= 55)
    .sort((first, second) => {
      if (second.score !== first.score) {
        return second.score - first.score;
      }

      const priorityDifference = priority[first.item.type] - priority[second.item.type];

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      return first.index - second.index;
    });

  return rankedResults.slice(0, limit).map(result => result.item);
}
