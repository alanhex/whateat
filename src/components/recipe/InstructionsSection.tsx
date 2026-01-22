import { CookingStep } from '@/types';

interface InstructionsSectionProps {
  steps: CookingStep[];
}

export function InstructionsSection({ steps }: InstructionsSectionProps) {
  if (steps.length === 0) {
    return null;
  }

  return (
    <div className="py-4">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">Instructions</h2>
      <ol className="space-y-4">
        {steps.map((step) => (
          <li key={step.number} className="flex gap-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm flex items-center justify-center">
              {step.number}
            </span>
            <p className="text-gray-700 leading-relaxed pt-0.5">
              {step.instruction}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
