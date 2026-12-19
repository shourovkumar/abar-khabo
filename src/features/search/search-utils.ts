import { DHAKA_AREA_ITEMS } from './dhaka-area-data';
import { SEARCH_ITEMS, type SearchItem } from './search-data';

const ALL_SEARCH_ITEMS: SearchItem[] = [...SEARCH_ITEMS, ...DHAKA_AREA_ITEMS];

/**
 * Convert Bengali numerals to English numerals.
 */
function convertBengaliDigits(value: string): string {
  return value.replace(/[০-৯]/g, digit => String(digit.charCodeAt(0) - 0x09e6));
}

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
 * Words that connect search terms but should not
 * independently produce search results.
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
    'ভিতরে',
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
 * Split a query into meaningful search tokens.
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
 * Convert a string into Unicode code points.
 */
function toCharacters(value: string): string[] {
  return Array.from(value);
}

/**
 * Calculate Unicode-aware Levenshtein distance.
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
 * Score one normalized query against one alias.
 */
function scoreAlias(query: string, alias: string): number {
  const normalizedAlias = normalizeSearchText(alias);

  if (!normalizedAlias) {
    return 0;
  }

  if (query === normalizedAlias) {
    return 100;
  }

  if (normalizedAlias.startsWith(query)) {
    return 92;
  }

  if (normalizedAlias.includes(query)) {
    return 86;
  }

  if (query.includes(normalizedAlias)) {
    return 74;
  }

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
 * Score one item against the full query and its tokens.
 */
function scoreSearchItem(
  normalizedQuery: string,
  queryTokens: string[],
  item: SearchItem,
  originalIndex: number,
): SearchItemScore {
  const searchableValues = getSearchableValues(item);

  const fullQueryScore = Math.max(
    ...searchableValues.map(value => scoreAlias(normalizedQuery, value)),
  );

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

  const coverageScore = (matchedTokenCount / queryTokens.length) * 100;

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
 * Rank locations by geographic specificity.
 *
 * Priority:
 * 3 = Area / neighbourhood
 * 2 = District
 * 1 = Division
 *
 * This only resolves ties between location results.
 */
function getLocationSpecificity(item: SearchItem): number {
  if (item.type !== 'location') {
    return 0;
  }

  if (item.subtitleEn.startsWith('Area in ')) {
    return 3;
  }

  if (item.subtitleEn === 'Bangladesh Division') {
    return 1;
  }

  return 2;
}

/**
 * Get ranked suggestions.
 *
 * Supports Bangla, English, Banglish, aliases,
 * partial matching and common spelling mistakes.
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

  const rankedResults = ALL_SEARCH_ITEMS.map((item, index) => ({
    item,
    ...scoreSearchItem(normalizedQuery, queryTokens, item, index),
  }))
    .filter(result => result.score >= 55)
    .sort((first, second) => {
      if (second.matchedTokenCount !== first.matchedTokenCount) {
        return second.matchedTokenCount - first.matchedTokenCount;
      }

      if (second.fullQueryScore !== first.fullQueryScore) {
        return second.fullQueryScore - first.fullQueryScore;
      }

      if (second.averageTokenScore !== first.averageTokenScore) {
        return second.averageTokenScore - first.averageTokenScore;
      }

      const priorityDifference = priority[first.item.type] - priority[second.item.type];

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      // When location results have equal search scores,
      // show the more specific geographic result first.
      if (first.item.type === 'location' && second.item.type === 'location') {
        const specificityDifference =
          getLocationSpecificity(second.item) - getLocationSpecificity(first.item);

        if (specificityDifference !== 0) {
          return specificityDifference;
        }
      }

      return first.originalIndex - second.originalIndex;
    });

  return rankedResults.slice(0, limit).map(result => result.item);
}

/**
 * Separate matching results by type.
 */
export function getSearchInterpretation(rawQuery: string): {
  foods: SearchItem[];
  categories: SearchItem[];
  locations: SearchItem[];
} {
  const matches = getSearchSuggestions(rawQuery, ALL_SEARCH_ITEMS.length);

  return {
    foods: matches.filter(item => item.type === 'food'),
    categories: matches.filter(item => item.type === 'category'),
    locations: matches.filter(item => item.type === 'location'),
  };
}

/**
 * Supported budget constraint.
 *
 * This represents a maximum budget in Bangladeshi Taka.
 * It does not confirm restaurant prices or availability.
 */
export type BudgetConstraint = {
  maxAmount: number;
  currency: 'BDT';
  matchedText: string;
};

/**
 * Extract maximum-budget expressions.
 *
 * Examples:
 * "under 200"
 * "under 200 taka"
 * "200 takar moddhe"
 * "200 tk er moddhe"
 * "২০০ টাকার মধ্যে"
 * "৳200 এর মধ্যে"
 * "সর্বোচ্চ ৫০০ টাকা"
 */
function extractBudgetConstraint(query: string): BudgetConstraint | null {
  const patterns = [
    /(?:^|\b)(?:under|below|within|up\s+to|upto|less\s+than|at\s+most|max(?:imum)?|not\s+more\s+than|budget(?:\s+of)?)\s*(?:৳\s*)?(\d[\d,]*)\s*(?:taka(?:r)?|tk|bdt)?/i,

    /(\d[\d,]*)\s*(?:taka(?:r)?|tk|bdt)\s*(?:er\s*)?(?:moddhe|modhhe|within|under|below|up\s+to|upto)/i,

    /(\d[\d,]*)\s*(?:টাকা|টাকার)\s*(?:এর\s*)?(?:মধ্যে|ভিতরে|কম|নিচে|পর্যন্ত)/i,

    /(?:৳|bdt)\s*(\d[\d,]*)\s*(?:এর\s*)?(?:মধ্যে|ভিতরে|কম|নিচে|পর্যন্ত)/i,

    /(?:সর্বোচ্চ|অনূর্ধ্ব|বাজেট)\s*(?:৳\s*)?(\d[\d,]*)\s*(?:টাকা|টাকার)?/i,
  ];

  for (const pattern of patterns) {
    const match = query.match(pattern);

    if (!match?.[1]) {
      continue;
    }

    const amount = Number(match[1].replace(/,/g, ''));

    if (!Number.isFinite(amount) || amount <= 0) {
      continue;
    }

    return {
      maxAmount: amount,
      currency: 'BDT',
      matchedText: match[0].trim(),
    };
  }

  return null;
}

export type ParsedSearchQuery = {
  originalQuery: string;
  cleanedQuery: string;
  foods: SearchItem[];
  categories: SearchItem[];
  locations: SearchItem[];
  budget: BudgetConstraint | null;
  queryTokens: string[];
  unrecognizedTerms: string[];
};

/**
 * Parse a natural-language search query into structured criteria.
 *
 * This is dictionary-based interpretation, not AI or restaurant
 * database search. Unrecognized terms are preserved for transparency.
 */
export function parseNaturalLanguageQuery(rawQuery: string): ParsedSearchQuery {
  const preparedQuery = convertBengaliDigits(rawQuery.normalize('NFKC'));

  const budget = extractBudgetConstraint(preparedQuery);

  const cleanedQuery = budget
    ? preparedQuery.replace(budget.matchedText, ' ').replace(/\s+/g, ' ').trim()
    : preparedQuery.trim();

  const queryTokens = tokenizeSearchQuery(cleanedQuery);
  const interpretation = getSearchInterpretation(cleanedQuery);

  const recognizedTokens = new Set(
    queryTokens.filter(token =>
      ALL_SEARCH_ITEMS.some(item =>
        getSearchableValues(item).some(value => scoreAlias(token, value) >= 55),
      ),
    ),
  );

  const unrecognizedTerms = queryTokens.filter(token => !recognizedTokens.has(token));

  return {
    originalQuery: rawQuery,
    cleanedQuery,
    foods: interpretation.foods,
    categories: interpretation.categories,
    locations: interpretation.locations,
    budget,
    queryTokens,
    unrecognizedTerms,
  };
}
