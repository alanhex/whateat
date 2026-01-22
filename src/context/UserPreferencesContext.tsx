import { createContext, useContext, ReactNode } from 'react';
import { useUserPreferences } from '@/hooks/useUserPreferences';

type UserPreferencesContextType = ReturnType<typeof useUserPreferences>;

const UserPreferencesContext = createContext<UserPreferencesContextType | null>(null);

export function UserPreferencesProvider({ children }: { children: ReactNode }) {
  const userPreferences = useUserPreferences();

  return (
    <UserPreferencesContext.Provider value={userPreferences}>
      {children}
    </UserPreferencesContext.Provider>
  );
}

export function useUserPreferencesContext() {
  const context = useContext(UserPreferencesContext);

  if (!context) {
    throw new Error('useUserPreferencesContext must be used within a UserPreferencesProvider');
  }

  return context;
}
