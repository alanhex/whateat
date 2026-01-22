import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '@/components/layout';
import { Button } from '@/components/ui';
import { StepIndicator, DietaryStep, AllergenStep } from '@/components/onboarding';
import { useUserPreferencesContext } from '@/context';
import { DietaryPreference, AllergenType } from '@/types';

export function OnboardingPage() {
  const navigate = useNavigate();
  const { preferences, setDietaryPreference, toggleAllergen, completeOnboarding } =
    useUserPreferencesContext();

  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 2;

  const handleDietaryChange = (diet: DietaryPreference) => {
    setDietaryPreference(diet);
  };

  const handleAllergenToggle = (allergen: AllergenType) => {
    toggleAllergen(allergen);
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      completeOnboarding();
      navigate('/');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <Container className="flex flex-col min-h-screen pt-8">
      <div className="text-center mb-8">
        <span className="text-4xl mb-4 block">🍽️</span>
        <h1 className="text-3xl font-bold text-gray-900">QuickBite</h1>
        <p className="text-gray-500 mt-2">Find your perfect meal</p>
      </div>

      <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />

      <div className="flex-1 py-8">
        {currentStep === 0 && (
          <DietaryStep
            value={preferences.dietaryPreference}
            onChange={handleDietaryChange}
          />
        )}
        {currentStep === 1 && (
          <AllergenStep
            value={preferences.allergens}
            onChange={handleAllergenToggle}
          />
        )}
      </div>

      <div className="flex gap-3 pb-8">
        {currentStep > 0 && (
          <Button variant="secondary" onClick={handleBack} className="flex-1">
            Back
          </Button>
        )}
        <Button onClick={handleNext} className="flex-1">
          {currentStep === totalSteps - 1 ? "Let's Go!" : 'Continue'}
        </Button>
      </div>
    </Container>
  );
}
