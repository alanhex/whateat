export const MEALDB_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const MEALDB_ENDPOINTS = {
  SEARCH_BY_NAME: '/search.php',
  LOOKUP_BY_ID: '/lookup.php',
  RANDOM: '/random.php',
  CATEGORIES: '/categories.php',
  LIST_CATEGORIES: '/list.php?c=list',
  LIST_AREAS: '/list.php?a=list',
  LIST_INGREDIENTS: '/list.php?i=list',
  FILTER_BY_CATEGORY: '/filter.php',
  FILTER_BY_AREA: '/filter.php',
  FILTER_BY_INGREDIENT: '/filter.php',
} as const;
