import { Meal } from '@/types';

interface RecipeStatsProps {
  meal: Meal;
}

export function RecipeStats({ meal }: RecipeStatsProps) {
  const complexityLabel = {
    simple: 'Simple',
    moderate: 'Moderate',
    complex: 'Complex',
  };

  const formatTime = (minutes: number): string => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${minutes} min`;
  };

  return (
    <div className="flex justify-around py-4 border-b border-gray-100">
      <div className="text-center">
        <div className="text-2xl mb-1">
          <svg
            className="w-6 h-6 mx-auto text-primary-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <p className="text-sm font-semibold text-gray-900">
          {formatTime(meal.estimatedCookTime)}
        </p>
        <p className="text-xs text-gray-500">Cook time</p>
      </div>

      <div className="text-center">
        <div className="text-2xl mb-1">
          <svg
            className="w-6 h-6 mx-auto text-primary-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <p className="text-sm font-semibold text-gray-900">
          {meal.ingredientCount}
        </p>
        <p className="text-xs text-gray-500">Ingredients</p>
      </div>

      <div className="text-center">
        <div className="text-2xl mb-1">
          <svg
            className="w-6 h-6 mx-auto text-primary-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
        <p className="text-sm font-semibold text-gray-900">
          {complexityLabel[meal.complexity]}
        </p>
        <p className="text-xs text-gray-500">Difficulty</p>
      </div>
    </div>
  );
}
