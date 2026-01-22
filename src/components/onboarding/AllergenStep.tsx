import { AllergenType } from '@/types';
import { ALLERGEN_LABELS } from '@/constants/allergens.constants';

interface AllergenStepProps {
  value: AllergenType[];
  onChange: (allergen: AllergenType) => void;
}

const allergenOptions: AllergenType[] = [
  'gluten',
  'dairy',
  'eggs',
  'nuts',
  'peanuts',
  'shellfish',
  'fish',
  'soy',
  'sesame',
];

const allergenIcons: Record<AllergenType, string> = {
  gluten: '🌾',
  dairy: '🥛',
  eggs: '🥚',
  nuts: '🥜',
  peanuts: '🥜',
  shellfish: '🦐',
  fish: '🐟',
  soy: '🫘',
  sesame: '🌰',
};

export function AllergenStep({ value, onChange }: AllergenStepProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Any allergies?
        </h2>
        <p className="text-gray-600">
          Select all that apply - we'll warn you about these
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {allergenOptions.map((allergen) => {
          const isSelected = value.includes(allergen);
          return (
            <button
              key={allergen}
              onClick={() => onChange(allergen)}
              className={`
                p-3 rounded-xl border-2 text-center transition-all duration-200
                ${
                  isSelected
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }
              `}
            >
              <span className="text-xl block mb-1">{allergenIcons[allergen]}</span>
              <span className="text-xs font-medium text-gray-700">
                {ALLERGEN_LABELS[allergen]}
              </span>
            </button>
          );
        })}
      </div>

      {value.length === 0 && (
        <p className="text-center text-sm text-gray-500 mt-4">
          No allergies? Just continue to the next step
        </p>
      )}
    </div>
  );
}
