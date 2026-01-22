import { Complexity } from '@/types';

export function calculateComplexity(ingredientCount: number): Complexity {
  if (ingredientCount <= 6) {
    return 'simple';
  } else if (ingredientCount <= 10) {
    return 'moderate';
  } else {
    return 'complex';
  }
}

export function matchesComplexityPreference(
  recipeComplexity: Complexity,
  preferredComplexity: Complexity | 'any'
): boolean {
  if (preferredComplexity === 'any') {
    return true;
  }

  if (preferredComplexity === 'simple') {
    return recipeComplexity === 'simple';
  }

  if (preferredComplexity === 'complex') {
    return recipeComplexity === 'moderate' || recipeComplexity === 'complex';
  }

  return recipeComplexity === preferredComplexity;
}
