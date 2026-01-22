import { useNavigate } from 'react-router-dom';
import { Header, Container } from '@/components/layout';
import { Alert } from '@/components/ui';
import { TimeSlider, ComplexityToggle, DiscoverButton } from '@/components/home';
import { useUserPreferencesContext, useRecipeContext } from '@/context';
import { DIETARY_LABELS } from '@/constants/dietary.constants';

export function HomePage() {
  const navigate = useNavigate();
  const { preferences, setMaxCookTime, setComplexityPreference } =
    useUserPreferencesContext();
  const { isLoading, error, getRecommendation, clearError } = useRecipeContext();

  const handleDiscover = async () => {
    const meal = await getRecommendation(preferences);
    if (meal) {
      navigate(`/recipe/${meal.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <Container className="pt-6 pb-24">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            What's for dinner?
          </h2>
          <p className="text-gray-600">
            Set your preferences and discover a recipe
          </p>
        </div>

        <div className="bg-primary-50 rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-700 font-medium">Your diet</p>
              <p className="text-primary-900 font-semibold">
                {DIETARY_LABELS[preferences.dietaryPreference]}
              </p>
            </div>
            {preferences.allergens.length > 0 && (
              <div className="text-right">
                <p className="text-sm text-primary-700 font-medium">Avoiding</p>
                <p className="text-primary-900 font-semibold">
                  {preferences.allergens.length} allergen
                  {preferences.allergens.length !== 1 ? 's' : ''}
                </p>
              </div>
            )}
          </div>
        </div>

        {error && (
          <Alert variant="error" className="mb-6" onClose={clearError}>
            {error}
          </Alert>
        )}

        <div className="space-y-4">
          <TimeSlider
            value={preferences.maxCookTime}
            onChange={setMaxCookTime}
          />

          <ComplexityToggle
            value={preferences.complexityPreference}
            onChange={setComplexityPreference}
          />
        </div>
      </Container>

      <DiscoverButton onClick={handleDiscover} isLoading={isLoading} />
    </div>
  );
}
