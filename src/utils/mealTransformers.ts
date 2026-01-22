import { MealDBRawMeal, Meal, Ingredient } from '@/types';
import { detectAllergen, detectAllergensInIngredients } from './allergenDetector';
import { calculateComplexity } from './complexityCalculator';
import { estimateCookTime } from './cookTimeEstimator';
import { parseInstructions } from './instructionParser';

export function extractIngredients(rawMeal: MealDBRawMeal): Ingredient[] {
  const ingredients: Ingredient[] = [];

  for (let i = 1; i <= 20; i++) {
    const ingredientKey = `strIngredient${i}` as keyof MealDBRawMeal;
    const measureKey = `strMeasure${i}` as keyof MealDBRawMeal;

    const ingredientName = rawMeal[ingredientKey] as string | null;
    const measure = rawMeal[measureKey] as string | null;

    if (ingredientName && ingredientName.trim() !== '') {
      const { isAllergen, allergenType } = detectAllergen(ingredientName);

      ingredients.push({
        name: ingredientName.trim(),
        measure: measure?.trim() || '',
        isAllergen,
        allergenType,
      });
    }
  }

  return ingredients;
}

export function transformMeal(rawMeal: MealDBRawMeal): Meal {
  const ingredients = extractIngredients(rawMeal);
  const ingredientCount = ingredients.length;
  const steps = parseInstructions(rawMeal.strInstructions);

  return {
    id: rawMeal.idMeal,
    name: rawMeal.strMeal,
    category: rawMeal.strCategory,
    area: rawMeal.strArea,
    thumbnail: rawMeal.strMealThumb,
    youtubeUrl: rawMeal.strYoutube || null,
    ingredients,
    instructions: rawMeal.strInstructions,
    steps,
    ingredientCount,
    complexity: calculateComplexity(ingredientCount),
    estimatedCookTime: estimateCookTime(
      rawMeal.strCategory,
      ingredientCount,
      rawMeal.strInstructions
    ),
    containsAllergens: detectAllergensInIngredients(ingredients),
  };
}
