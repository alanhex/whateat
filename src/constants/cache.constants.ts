export const CACHE_TTL = {
  CATEGORIES: 24 * 60 * 60 * 1000,
  MEAL: 60 * 60 * 1000,
  FILTER_RESULTS: 30 * 60 * 1000,
} as const;

export const CACHE_KEYS = {
  CATEGORIES: 'mealdb_categories',
  MEAL: (id: string) => `meal_${id}`,
  FILTER_CATEGORY: (category: string) => `filter_cat_${category}`,
  USER_PREFERENCES: 'quickbite_prefs',
} as const;

export const STORAGE_TYPE = {
  LOCAL: 'local',
  SESSION: 'session',
} as const;
