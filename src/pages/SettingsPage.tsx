import { Header, Container } from '@/components/layout';
import { Button, Card } from '@/components/ui';
import { useUserPreferencesContext } from '@/context';
import { DIETARY_LABELS } from '@/constants/dietary.constants';
import { ALLERGEN_LABELS } from '@/constants/allergens.constants';
import { DietaryPreference, AllergenType } from '@/types';

const dietaryOptions: DietaryPreference[] = [
  'omnivore',
  'vegetarian',
  'vegan',
  'pescatarian',
  'no-pork',
  'no-beef',
];

const allergenOptions: AllergenType[] = [
  'gluten',
  'dairy',
  'eggs',
  'nuts',
  'peanuts',
  'shellfish',
  'fish',
  'soy',
  'sesame',
];

export function SettingsPage() {
  const { preferences, setDietaryPreference, toggleAllergen, resetPreferences } =
    useUserPreferencesContext();

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all preferences?')) {
      resetPreferences();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showBack title="Settings" />

      <Container className="pt-6 pb-8">
        <Card padding="lg" className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Dietary Preference
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {dietaryOptions.map((diet) => (
              <button
                key={diet}
                onClick={() => setDietaryPreference(diet)}
                className={`
                  py-2.5 px-3 rounded-xl text-sm font-medium transition-all
                  ${
                    preferences.dietaryPreference === diet
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                {DIETARY_LABELS[diet]}
              </button>
            ))}
          </div>
        </Card>

        <Card padding="lg" className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Allergens
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Select allergens to be warned about
          </p>
          <div className="grid grid-cols-3 gap-2">
            {allergenOptions.map((allergen) => {
              const isSelected = preferences.allergens.includes(allergen);
              return (
                <button
                  key={allergen}
                  onClick={() => toggleAllergen(allergen)}
                  className={`
                    py-2 px-2 rounded-xl text-xs font-medium transition-all
                    ${
                      isSelected
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  {ALLERGEN_LABELS[allergen]}
                </button>
              );
            })}
          </div>
        </Card>

        <Card padding="lg" className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Favorites
          </h2>
          <p className="text-sm text-gray-500">
            {preferences.favoriteRecipeIds.length} saved recipes
          </p>
        </Card>

        <Button
          variant="danger"
          fullWidth
          onClick={handleReset}
          className="mt-6"
        >
          Reset All Preferences
        </Button>
      </Container>
    </div>
  );
}
