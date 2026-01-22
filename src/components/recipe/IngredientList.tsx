import { Ingredient, AllergenType } from '@/types';

interface IngredientListProps {
  ingredients: Ingredient[];
  userAllergens?: AllergenType[];
}

export function IngredientList({ ingredients, userAllergens = [] }: IngredientListProps) {
  const isUserAllergen = (ingredient: Ingredient): boolean => {
    return ingredient.isAllergen &&
           ingredient.allergenType !== undefined &&
           userAllergens.includes(ingredient.allergenType);
  };

  return (
    <div className="py-4">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">Ingredients</h2>
      <ul className="space-y-2">
        {ingredients.map((ingredient, index) => {
          const dangerous = isUserAllergen(ingredient);
          return (
            <li
              key={index}
              className={`
                flex items-center justify-between py-2 px-3 rounded-xl
                ${dangerous ? 'bg-red-50 border border-red-200' : 'bg-gray-50'}
              `}
            >
              <span
                className={`font-medium ${
                  dangerous ? 'text-red-700' : 'text-gray-900'
                }`}
              >
                {ingredient.name}
                {dangerous && (
                  <span className="ml-2 text-xs text-red-600 font-normal">
                    (allergen)
                  </span>
                )}
              </span>
              <span className="text-sm text-gray-500">{ingredient.measure}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
