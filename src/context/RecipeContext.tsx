import { createContext, useContext, ReactNode } from 'react';
import { useRecipeEngine } from '@/hooks/useRecipeEngine';

type RecipeContextType = ReturnType<typeof useRecipeEngine>;

const RecipeContext = createContext<RecipeContextType | null>(null);

export function RecipeProvider({ children }: { children: ReactNode }) {
  const recipeEngine = useRecipeEngine();

  return (
    <RecipeContext.Provider value={recipeEngine}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipeContext() {
  const context = useContext(RecipeContext);

  if (!context) {
    throw new Error('useRecipeContext must be used within a RecipeProvider');
  }

  return context;
}
