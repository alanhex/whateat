import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container } from '@/components/layout';
import { Button, Spinner, Alert } from '@/components/ui';
import {
  RecipeHeader,
  RecipeStats,
  IngredientList,
  AllergenBanner,
  InstructionsSection,
} from '@/components/recipe';
import { useRecipeContext, useUserPreferencesContext } from '@/context';

export function RecipePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentMeal, isLoading, error, fetchRecipeById, hasUserAllergen } =
    useRecipeContext();
  const { preferences, addFavorite, removeFavorite, isFavorite } =
    useUserPreferencesContext();

  const [showAllergenBanner, setShowAllergenBanner] = useState(true);

  useEffect(() => {
    if (id) {
      fetchRecipeById(id);
    }
  }, [id, fetchRecipeById]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !currentMeal) {
    return (
      <Container className="pt-8">
        <Alert variant="error" title="Error loading recipe">
          {error || 'Recipe not found'}
        </Alert>
        <Button onClick={() => navigate('/')} className="mt-4" variant="secondary">
          Go Home
        </Button>
      </Container>
    );
  }

  const hasAllergenConflict = hasUserAllergen(currentMeal, preferences);
  const matchedAllergens = currentMeal.containsAllergens.filter((a) =>
    preferences.allergens.includes(a)
  );

  const favorited = isFavorite(currentMeal.id);

  const handleFavoriteToggle = () => {
    if (favorited) {
      removeFavorite(currentMeal.id);
    } else {
      addFavorite(currentMeal.id);
    }
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="sticky top-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-black/50 to-transparent absolute w-full">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={handleFavoriteToggle}
          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
        >
          <svg
            className={`w-5 h-5 ${favorited ? 'text-red-500 fill-current' : 'text-white'}`}
            fill={favorited ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      <RecipeHeader meal={currentMeal} />

      {hasAllergenConflict && showAllergenBanner && (
        <AllergenBanner
          matchedAllergens={matchedAllergens}
          onDismiss={() => setShowAllergenBanner(false)}
        />
      )}

      <div className="px-4">
        <RecipeStats meal={currentMeal} />
        <IngredientList
          ingredients={currentMeal.ingredients}
          userAllergens={preferences.allergens}
        />
        <InstructionsSection steps={currentMeal.steps} />

        {currentMeal.youtubeUrl && (
          <a
            href={currentMeal.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 mt-4 rounded-xl bg-red-50 text-red-600 font-medium hover:bg-red-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Watch Video
          </a>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent safe-bottom">
        <div className="max-w-lg mx-auto">
          <Link to={`/recipe/${currentMeal.id}/cook`}>
            <Button fullWidth size="lg" className="shadow-lg shadow-primary-500/20">
              Start Cooking
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
