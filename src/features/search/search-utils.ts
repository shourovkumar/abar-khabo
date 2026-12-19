import { SEARCH_ITEMS, type SearchItem } from './search-data';

/**
 * Normalize text before searching.
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u200B-\u200F\uFEFF]/g, '')
    .replace(/\u09AF\u09BC/g, '\u09DF')
    .replace(/\u09A1\u09BC/g, '\u09DC')
    .replace(/\u09A2\u09BC/g, '\u09DD')
    .replace(/[০-৯]/g, digit => String(digit.charCodeAt(0) - 0x09e6))
    .replace(/[\s\p{P}\p{S}_]+/gu, '')
    .trim();
}

/**
 * Common connecting and generic words that should not
 * independently create search results.
 */
const SEARCH_STOP_WORDS = new Set(
  [
    // English
    'a',
    'an',
    'the',
    'in',
    'at',
    'near',
    'nearby',
    'around',
    'to',
    'for',
    'of',
    'and',
    'or',
    'with',
    'from',
    'under',
    'below',
    'within',
    'between',
    'on',
    'where',
    'find',
    'show',
    'search',
    'food',
    'foods',
    'restaurant',
    'restaurants',
    'place',
    'places',
    'location',
    'locations',
    'district',
    'districts',
    'division',
    'divisions',

    // Banglish
    'te',
    'e',
    'er',
    'theke',
    'kache',
    'kachei',
    'pashe',
    'ashepashe',
    'moddhe',
    'modhhe',
    'taka',
    'takar',
    'tk',
    'takae',
    'kothay',
    'khujun',
    'dekhao',
    'jonno',
    'bivag',
    'jela',

    // Bangla
    'তে',
    'এর',
    'এ',
    'থেকে',
    'কাছে',
    'কাছাকাছি',
    'পাশে',
    'আশেপাশে',
    'মধ্যে',
    'টাকা',
    'টাকার',
    'খাবার',
    'খুঁজুন',
    'দেখাও',
    'কোথায়',
    'কোথায়',
    'আমার',
    'জন্য',
    'এবং',
    'ও',
    'বিভাগ',
    'জেলা',
    'জেলার',
  ].map(normalizeSearchText),
);

/**
 * Split a multi-word query into meaningful search tokens.
 *
 * The original query is preserved separately for full-phrase matching.
 */
export function tokenizeSearchQuery(rawQuery: string): string[] {
  const rawTokens = rawQuery.normalize('NFKC').match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];

  return [
    ...new Set(
      rawTokens
        .map(normalizeSearchText)
        .filter(token => token.length > 0 && !SEARCH_STOP_WORDS.has(token)),
    ),
  ];
}

/**
 * Convert strings into Unicode code-point arrays.
 */
function toCharacters(value: string): string[] {
  return Array.from(value);
}

/**
 * Calculate Unicode-aware Levenshtein edit distance.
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
 * Score a normalized query against one alias.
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

  // Longer query containing a known alias.
  if (query.includes(normalizedAlias)) {
    return 74;
  }

  const queryLength = toCharacters(query).length;
  const aliasLength = toCharacters(normalizedAlias).length;

  // Avoid fuzzy matching very short words.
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

function getSearchableValues(item: SearchItem): string[] {
  return [item.nameBn, item.nameEn, item.subtitleBn, item.subtitleEn, ...item.aliases];
}

type SearchItemScore = {
  score: number;
  matchedTokenCount: number;
  averageTokenScore: number;
  fullQueryScore: number;
  originalIndex: number;
};

/**
 * Score a search item against the complete query and its tokens.
 *
 * Multi-word matching allows an item to match one or more
 * meaningful words in the query.
 */
function scoreSearchItem(
  normalizedQuery: string,
  queryTokens: string[],
  item: SearchItem,
  originalIndex: number,
): SearchItemScore {
  const searchableValues = getSearchableValues(item);

  // Try the complete query first.
  const fullQueryScore = Math.max(
    ...searchableValues.map(value => scoreAlias(normalizedQuery, value)),
  );

  // Score every meaningful query token independently.
  const tokenScores = queryTokens.map(token =>
    Math.max(...searchableValues.map(value => scoreAlias(token, value))),
  );

  const matchedScores = tokenScores.filter(score => score >= 55);

  const matchedTokenCount = matchedScores.length;

  const averageTokenScore =
    matchedTokenCount > 0
      ? matchedScores.reduce((total, score) => total + score, 0) / matchedTokenCount
      : 0;

  if (matchedTokenCount === 0) {
    return {
      score: fullQueryScore,
      matchedTokenCount: 0,
      averageTokenScore: 0,
      fullQueryScore,
      originalIndex,
    };
  }

  // Reward items that match more meaningful query tokens.
  const coverageScore = (matchedTokenCount / queryTokens.length) * 100;

  // Full-phrase matches remain highly relevant.
  const tokenScore = coverageScore * 0.7 + averageTokenScore * 0.3;

  return {
    score: Math.max(fullQueryScore, tokenScore),
    matchedTokenCount,
    averageTokenScore,
    fullQueryScore,
    originalIndex,
  };
}

/**
 * Return ranked search results.
 */
export function getSearchSuggestions(rawQuery: string, limit = 8): SearchItem[] {
  const normalizedQuery = normalizeSearchText(rawQuery);
  const queryTokens = tokenizeSearchQuery(rawQuery);

  if (!normalizedQuery || queryTokens.length === 0) {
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
    ...scoreSearchItem(normalizedQuery, queryTokens, item, index),
  }))
    .filter(result => result.score >= 55)
    .sort((first, second) => {
      // Prefer items matching more query tokens.
      if (second.matchedTokenCount !== first.matchedTokenCount) {
        return second.matchedTokenCount - first.matchedTokenCount;
      }

      // Prefer full-phrase matches.
      if (second.fullQueryScore !== first.fullQueryScore) {
        return second.fullQueryScore - first.fullQueryScore;
      }

      // Compare token matching quality.
      if (second.averageTokenScore !== first.averageTokenScore) {
        return second.averageTokenScore - first.averageTokenScore;
      }

      // Food results appear before categories and locations on ties.
      const priorityDifference = priority[first.item.type] - priority[second.item.type];

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      return first.originalIndex - second.originalIndex;
    });

  return rankedResults.slice(0, limit).map(result => result.item);
}

/**
 * Interpret matching entities by type.
 *
 * This is useful for showing detected food, category
 * and location separately on the results page.
 */
export function getSearchInterpretation(rawQuery: string): {
  foods: SearchItem[];
  categories: SearchItem[];
  locations: SearchItem[];
} {
  const matches = getSearchSuggestions(rawQuery, SEARCH_ITEMS.length);

  return {
    foods: matches.filter(item => item.type === 'food'),
    categories: matches.filter(item => item.type === 'category'),
    locations: matches.filter(item => item.type === 'location'),
  };
}
