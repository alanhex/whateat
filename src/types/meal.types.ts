export type AllergenType =
  | 'gluten'
  | 'dairy'
  | 'eggs'
  | 'nuts'
  | 'peanuts'
  | 'shellfish'
  | 'fish'
  | 'soy'
  | 'sesame';

export type Complexity = 'simple' | 'moderate' | 'complex';

export interface Ingredient {
  name: string;
  measure: string;
  isAllergen: boolean;
  allergenType?: AllergenType;
}

export interface CookingStep {
  number: number;
  instruction: string;
  estimatedTime?: number;
}

export interface Meal {
  id: string;
  name: string;
  category: string;
  area: string;
  thumbnail: string;
  youtubeUrl: string | null;
  ingredients: Ingredient[];
  instructions: string;
  steps: CookingStep[];
  ingredientCount: number;
  complexity: Complexity;
  estimatedCookTime: number;
  containsAllergens: AllergenType[];
}
