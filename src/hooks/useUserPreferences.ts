import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { UserPreferences, DEFAULT_USER_PREFERENCES, AllergenType, DietaryPreference, Complexity } from '@/types';
import { CACHE_KEYS } from '@/constants/cache.constants';

export function useUserPreferences() {
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    CACHE_KEYS.USER_PREFERENCES,
    DEFAULT_USER_PREFERENCES
  );

  const updatePreferences = useCallback((updates: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...updates }));
  }, [setPreferences]);

  const setDietaryPreference = useCallback((dietaryPreference: DietaryPreference) => {
    updatePreferences({ dietaryPreference });
  }, [updatePreferences]);

  const toggleAllergen = useCallback((allergen: AllergenType) => {
    setPreferences((prev) => {
      const allergens = prev.allergens.includes(allergen)
        ? prev.allergens.filter((a) => a !== allergen)
        : [...prev.allergens, allergen];
      return { ...prev, allergens };
    });
  }, [setPreferences]);

  const setAllergens = useCallback((allergens: AllergenType[]) => {
    updatePreferences({ allergens });
  }, [updatePreferences]);

  const setMaxCookTime = useCallback((maxCookTime: number) => {
    updatePreferences({ maxCookTime });
  }, [updatePreferences]);

  const setComplexityPreference = useCallback((complexityPreference: Complexity | 'any') => {
    updatePreferences({ complexityPreference });
  }, [updatePreferences]);

  const completeOnboarding = useCallback(() => {
    updatePreferences({ hasCompletedOnboarding: true });
  }, [updatePreferences]);

  const addFavorite = useCallback((recipeId: string) => {
    setPreferences((prev) => {
      if (prev.favoriteRecipeIds.includes(recipeId)) {
        return prev;
      }
      return {
        ...prev,
        favoriteRecipeIds: [...prev.favoriteRecipeIds, recipeId],
      };
    });
  }, [setPreferences]);

  const removeFavorite = useCallback((recipeId: string) => {
    setPreferences((prev) => ({
      ...prev,
      favoriteRecipeIds: prev.favoriteRecipeIds.filter((id) => id !== recipeId),
    }));
  }, [setPreferences]);

  const isFavorite = useCallback((recipeId: string) => {
    return preferences.favoriteRecipeIds.includes(recipeId);
  }, [preferences.favoriteRecipeIds]);

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_USER_PREFERENCES);
  }, [setPreferences]);

  return {
    preferences,
    updatePreferences,
    setDietaryPreference,
    toggleAllergen,
    setAllergens,
    setMaxCookTime,
    setComplexityPreference,
    completeOnboarding,
    addFavorite,
    removeFavorite,
    isFavorite,
    resetPreferences,
  };
}
