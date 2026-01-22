import { AllergenType, Ingredient } from '@/types';
import { ALLERGEN_KEYWORDS } from '@/constants/allergens.constants';

export function detectAllergen(ingredientName: string): { isAllergen: boolean; allergenType?: AllergenType } {
  const lowerName = ingredientName.toLowerCase();

  for (const [allergenType, keywords] of Object.entries(ALLERGEN_KEYWORDS)) {
    for (const keyword of keywords) {
      if (lowerName.includes(keyword.toLowerCase())) {
        return {
          isAllergen: true,
          allergenType: allergenType as AllergenType,
        };
      }
    }
  }

  return { isAllergen: false };
}

export function detectAllergensInIngredients(ingredients: Ingredient[]): AllergenType[] {
  const allergens = new Set<AllergenType>();

  for (const ingredient of ingredients) {
    if (ingredient.isAllergen && ingredient.allergenType) {
      allergens.add(ingredient.allergenType);
    }
  }

  return Array.from(allergens);
}

export function hasUserAllergen(containedAllergens: AllergenType[], userAllergens: AllergenType[]): boolean {
  return containedAllergens.some((allergen) => userAllergens.includes(allergen));
}
