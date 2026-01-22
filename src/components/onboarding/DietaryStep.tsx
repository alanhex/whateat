import { DietaryPreference } from '@/types';
import { DIETARY_LABELS } from '@/constants/dietary.constants';

interface DietaryStepProps {
  value: DietaryPreference;
  onChange: (value: DietaryPreference) => void;
}

const dietaryOptions: DietaryPreference[] = [
  'omnivore',
  'vegetarian',
  'vegan',
  'pescatarian',
  'no-pork',
  'no-beef',
];

const dietaryIcons: Record<DietaryPreference, string> = {
  omnivore: '🍖',
  vegetarian: '🥬',
  vegan: '🌱',
  pescatarian: '🐟',
  'no-pork': '🚫🐷',
  'no-beef': '🚫🐄',
};

export function DietaryStep({ value, onChange }: DietaryStepProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          What's your diet?
        </h2>
        <p className="text-gray-600">
          We'll find recipes that match your preferences
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {dietaryOptions.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`
              p-4 rounded-2xl border-2 text-left transition-all duration-200
              ${
                value === option
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }
            `}
          >
            <span className="text-2xl block mb-2">{dietaryIcons[option]}</span>
            <span className="font-medium text-gray-900">
              {DIETARY_LABELS[option]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
