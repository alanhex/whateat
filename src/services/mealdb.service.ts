import { MEALDB_BASE_URL, MEALDB_ENDPOINTS } from '@/constants/api.constants';
import { CACHE_TTL, CACHE_KEYS } from '@/constants/cache.constants';
import { cacheService } from './cache.service';
import {
  MealDBRawMeal,
  MealDBSearchResponse,
  MealDBCategory,
  MealDBCategoriesResponse,
  MealDBFilterMeal,
  MealDBFilterResponse,
} from '@/types';

async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

export const mealdbService = {
  async getMealById(id: string): Promise<MealDBRawMeal | null> {
    const cacheKey = CACHE_KEYS.MEAL(id);
    const cached = cacheService.get<MealDBRawMeal>(cacheKey);

    if (cached) {
      return cached;
    }

    const url = `${MEALDB_BASE_URL}${MEALDB_ENDPOINTS.LOOKUP_BY_ID}?i=${id}`;
    const response = await fetchJSON<MealDBSearchResponse>(url);

    if (response.meals && response.meals.length > 0) {
      const meal = response.meals[0];
      cacheService.set(cacheKey, meal, CACHE_TTL.MEAL);
      return meal;
    }

    return null;
  },

  async getRandomMeal(): Promise<MealDBRawMeal | null> {
    const url = `${MEALDB_BASE_URL}${MEALDB_ENDPOINTS.RANDOM}`;
    const response = await fetchJSON<MealDBSearchResponse>(url);

    if (response.meals && response.meals.length > 0) {
      const meal = response.meals[0];
      cacheService.set(CACHE_KEYS.MEAL(meal.idMeal), meal, CACHE_TTL.MEAL);
      return meal;
    }

    return null;
  },

  async searchByName(name: string): Promise<MealDBRawMeal[]> {
    const url = `${MEALDB_BASE_URL}${MEALDB_ENDPOINTS.SEARCH_BY_NAME}?s=${encodeURIComponent(name)}`;
    const response = await fetchJSON<MealDBSearchResponse>(url);
    return response.meals || [];
  },

  async getCategories(): Promise<MealDBCategory[]> {
    const cached = cacheService.get<MealDBCategory[]>(CACHE_KEYS.CATEGORIES);

    if (cached) {
      return cached;
    }

    const url = `${MEALDB_BASE_URL}${MEALDB_ENDPOINTS.CATEGORIES}`;
    const response = await fetchJSON<MealDBCategoriesResponse>(url);

    cacheService.set(CACHE_KEYS.CATEGORIES, response.categories, CACHE_TTL.CATEGORIES);
    return response.categories;
  },

  async filterByCategory(category: string): Promise<MealDBFilterMeal[]> {
    const cacheKey = CACHE_KEYS.FILTER_CATEGORY(category);
    const cached = cacheService.get<MealDBFilterMeal[]>(cacheKey, 'session');

    if (cached) {
      return cached;
    }

    const url = `${MEALDB_BASE_URL}${MEALDB_ENDPOINTS.FILTER_BY_CATEGORY}?c=${encodeURIComponent(category)}`;
    const response = await fetchJSON<MealDBFilterResponse>(url);

    const meals = response.meals || [];
    cacheService.set(cacheKey, meals, CACHE_TTL.FILTER_RESULTS, 'session');
    return meals;
  },

  async filterByArea(area: string): Promise<MealDBFilterMeal[]> {
    const url = `${MEALDB_BASE_URL}${MEALDB_ENDPOINTS.FILTER_BY_AREA}?a=${encodeURIComponent(area)}`;
    const response = await fetchJSON<MealDBFilterResponse>(url);
    return response.meals || [];
  },

  async filterByIngredient(ingredient: string): Promise<MealDBFilterMeal[]> {
    const url = `${MEALDB_BASE_URL}${MEALDB_ENDPOINTS.FILTER_BY_INGREDIENT}?i=${encodeURIComponent(ingredient)}`;
    const response = await fetchJSON<MealDBFilterResponse>(url);
    return response.meals || [];
  },
};
