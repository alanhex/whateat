import { CookingStep } from '@/types';

interface StepCarouselProps {
  steps: CookingStep[];
  currentStep: number;
  onStepChange: (step: number) => void;
}

export function StepCarousel({ steps, currentStep, onStepChange }: StepCarouselProps) {
  const step = steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-center gap-1 py-4">
        {steps.map((_, index) => (
          <button
            key={index}
            onClick={() => onStepChange(index)}
            className={`
              h-1.5 rounded-full transition-all duration-300
              ${index === currentStep ? 'w-6 bg-primary-500' : 'w-1.5 bg-gray-300'}
            `}
            aria-label={`Go to step ${index + 1}`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col justify-center px-6">
        <div className="text-center mb-4">
          <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium">
            Step {step.number} of {steps.length}
          </span>
        </div>

        <p className="text-xl text-gray-800 leading-relaxed text-center">
          {step.instruction}
        </p>

        {step.estimatedTime && (
          <p className="text-center mt-4 text-sm text-gray-500">
            Estimated time: {step.estimatedTime} min
          </p>
        )}
      </div>

      <div className="flex gap-3 p-4">
        <button
          onClick={() => onStepChange(currentStep - 1)}
          disabled={isFirst}
          className={`
            flex-1 py-3 px-4 rounded-xl font-medium transition-all
            ${
              isFirst
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }
          `}
        >
          Previous
        </button>
        <button
          onClick={() => onStepChange(currentStep + 1)}
          disabled={isLast}
          className={`
            flex-1 py-3 px-4 rounded-xl font-medium transition-all
            ${
              isLast
                ? 'bg-primary-200 text-primary-400 cursor-not-allowed'
                : 'bg-primary-500 text-white hover:bg-primary-600'
            }
          `}
        >
          {isLast ? 'Done!' : 'Next'}
        </button>
      </div>
    </div>
  );
}
