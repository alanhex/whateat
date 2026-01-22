import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Spinner, Alert } from '@/components/ui';
import { StepCarousel, TimerWidget } from '@/components/cooking-mode';
import { useRecipeContext } from '@/context';
import { useTimer } from '@/hooks';

export function CookingModePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentMeal, isLoading, error, fetchRecipeById } = useRecipeContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [showTimer, setShowTimer] = useState(false);

  const timer = useTimer(5);

  useEffect(() => {
    if (id && (!currentMeal || currentMeal.id !== id)) {
      fetchRecipeById(id);
    }
  }, [id, currentMeal, fetchRecipeById]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !currentMeal) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Alert variant="error" title="Error loading recipe">
          {error || 'Recipe not found'}
        </Alert>
      </div>
    );
  }

  const handleStepChange = (step: number) => {
    if (step >= 0 && step < currentMeal.steps.length) {
      setCurrentStep(step);
    }
  };

  const handleDone = () => {
    navigate(`/recipe/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => navigate(`/recipe/${id}`)}
            className="p-2 -ml-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <h1 className="font-semibold text-gray-900 truncate flex-1 text-center mx-4">
            {currentMeal.name}
          </h1>
          <button
            onClick={() => setShowTimer(!showTimer)}
            className={`p-2 rounded-xl transition-colors ${
              showTimer ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            <svg
              className="w-5 h-5"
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
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-lg mx-auto w-full flex flex-col">
        {showTimer ? (
          <div className="flex-1 flex items-center justify-center p-4">
            <TimerWidget
              formattedTime={timer.formattedTime}
              isRunning={timer.isRunning}
              progress={timer.progress}
              onStart={timer.start}
              onPause={timer.pause}
              onReset={timer.reset}
              onSetTime={timer.setTime}
            />
          </div>
        ) : (
          <StepCarousel
            steps={currentMeal.steps}
            currentStep={currentStep}
            onStepChange={(step) => {
              if (step >= currentMeal.steps.length) {
                handleDone();
              } else {
                handleStepChange(step);
              }
            }}
          />
        )}
      </div>
    </div>
  );
}
