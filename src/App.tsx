import { UserPreferencesProvider, RecipeProvider } from '@/context';
import { AppRouter } from '@/router';

function App() {
  return (
    <UserPreferencesProvider>
      <RecipeProvider>
        <AppRouter />
      </RecipeProvider>
    </UserPreferencesProvider>
  );
}

export default App;
