import { Meal } from '@/types';
import { Badge } from '@/components/ui';

interface RecipeHeaderProps {
  meal: Meal;
}

export function RecipeHeader({ meal }: RecipeHeaderProps) {
  return (
    <div className="relative">
      <img
        src={meal.thumbnail}
        alt={meal.name}
        className="w-full h-64 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h1 className="text-2xl font-bold text-white mb-2">{meal.name}</h1>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" className="bg-white/20 text-white backdrop-blur-sm">
            {meal.area}
          </Badge>
          <Badge variant="default" className="bg-white/20 text-white backdrop-blur-sm">
            {meal.category}
          </Badge>
        </div>
      </div>
    </div>
  );
}
