import { AllergenType, Complexity } from './meal.types';

export type DietaryPreference =
  | 'omnivore'
  | 'vegetarian'
  | 'vegan'
  | 'pescatarian'
  | 'no-pork'
  | 'no-beef';

export interface UserPreferences {
  hasCompletedOnboarding: boolean;
  dietaryPreference: DietaryPreference;
  allergens: AllergenType[];
  maxCookTime: number;
  complexityPreference: Complexity | 'any';
  favoriteRecipeIds: string[];
}

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  hasCompletedOnboarding: false,
  dietaryPreference: 'omnivore',
  allergens: [],
  maxCookTime: 45,
  complexityPreference: 'any',
  favoriteRecipeIds: [],
};
