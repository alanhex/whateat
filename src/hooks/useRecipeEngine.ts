import { useState, useCallback } from 'react';
import { mealdbService } from '@/services/mealdb.service';
import { transformMeal, matchesComplexityPreference, hasUserAllergen } from '@/utils';
import { Meal, UserPreferences } from '@/types';
import { DIETARY_CATEGORIES, EXCLUDED_INGREDIENTS } from '@/constants/dietary.constants';

interface RecipeEngineState {
  isLoading: boolean;
  error: string | null;
  currentMeal: Meal | null;
}

export function useRecipeEngine() {
  const [state, setState] = useState<RecipeEngineState>({
    isLoading: false,
    error: null,
    currentMeal: null,
  });

  const fetchRandomRecipe = useCallback(async (): Promise<Meal | null> => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const rawMeal = await mealdbService.getRandomMeal();

      if (!rawMeal) {
        setState((prev) => ({ ...prev, isLoading: false, error: 'No recipe found' }));
        return null;
      }

      const meal = transformMeal(rawMeal);
      setState({ isLoading: false, error: null, currentMeal: meal });
      return meal;
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Failed to fetch recipe';
      setState((prev) => ({ ...prev, isLoading: false, error }));
      return null;
    }
  }, []);

  const fetchRecipeById = useCallback(async (id: string): Promise<Meal | null> => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const rawMeal = await mealdbService.getMealById(id);

      if (!rawMeal) {
        setState((prev) => ({ ...prev, isLoading: false, error: 'Recipe not found' }));
        return null;
      }

      const meal = transformMeal(rawMeal);
      setState({ isLoading: false, error: null, currentMeal: meal });
      return meal;
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Failed to fetch recipe';
      setState((prev) => ({ ...prev, isLoading: false, error }));
      return null;
    }
  }, []);

  const meetsPreferences = useCallback((meal: Meal, preferences: UserPreferences): boolean => {
    if (meal.estimatedCookTime > preferences.maxCookTime) {
      return false;
    }

    if (!matchesComplexityPreference(meal.complexity, preferences.complexityPreference)) {
      return false;
    }

    const excludedIngredients = EXCLUDED_INGREDIENTS[preferences.dietaryPreference];
    if (excludedIngredients.length > 0) {
      const hasExcluded = meal.ingredients.some((ing) =>
        excludedIngredients.some((excluded) =>
          ing.name.toLowerCase().includes(excluded.toLowerCase())
        )
      );
      if (hasExcluded) {
        return false;
      }
    }

    return true;
  }, []);

  const getRecommendation = useCallback(async (
    preferences: UserPreferences,
    maxAttempts: number = 10
  ): Promise<Meal | null> => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const validCategories = DIETARY_CATEGORIES[preferences.dietaryPreference];

      if (validCategories.length > 0) {
        const randomCategory = validCategories[Math.floor(Math.random() * validCategories.length)];
        const categoryMeals = await mealdbService.filterByCategory(randomCategory);

        if (categoryMeals.length > 0) {
          const shuffled = [...categoryMeals].sort(() => Math.random() - 0.5);

          for (const filterMeal of shuffled.slice(0, maxAttempts)) {
            const rawMeal = await mealdbService.getMealById(filterMeal.idMeal);
            if (!rawMeal) continue;

            const meal = transformMeal(rawMeal);

            if (meetsPreferences(meal, preferences)) {
              setState({ isLoading: false, error: null, currentMeal: meal });
              return meal;
            }
          }
        }
      }

      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        const rawMeal = await mealdbService.getRandomMeal();
        if (!rawMeal) continue;

        const meal = transformMeal(rawMeal);

        if (meetsPreferences(meal, preferences)) {
          setState({ isLoading: false, error: null, currentMeal: meal });
          return meal;
        }
      }

      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: 'No recipes found matching your preferences. Try adjusting your filters.',
      }));
      return null;
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Failed to fetch recipe';
      setState((prev) => ({ ...prev, isLoading: false, error }));
      return null;
    }
  }, [meetsPreferences]);

  const searchRecipes = useCallback(async (query: string): Promise<Meal[]> => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const rawMeals = await mealdbService.searchByName(query);
      const meals = rawMeals.map(transformMeal);
      setState((prev) => ({ ...prev, isLoading: false }));
      return meals;
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Search failed';
      setState((prev) => ({ ...prev, isLoading: false, error }));
      return [];
    }
  }, []);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  const clearCurrentMeal = useCallback(() => {
    setState((prev) => ({ ...prev, currentMeal: null }));
  }, []);

  return {
    ...state,
    fetchRandomRecipe,
    fetchRecipeById,
    getRecommendation,
    searchRecipes,
    meetsPreferences,
    hasUserAllergen: (meal: Meal, preferences: UserPreferences) =>
      hasUserAllergen(meal.containsAllergens, preferences.allergens),
    clearError,
    clearCurrentMeal,
  };
}
