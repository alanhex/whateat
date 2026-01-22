import { Complexity } from '@/types';

type ComplexityOption = Complexity | 'any';

interface ComplexityToggleProps {
  value: ComplexityOption;
  onChange: (value: ComplexityOption) => void;
}

const options: { value: ComplexityOption; label: string; description: string }[] = [
  { value: 'any', label: 'Any', description: 'All recipes' },
  { value: 'simple', label: 'Simple', description: '6 or fewer ingredients' },
  { value: 'complex', label: 'Complex', description: 'More ingredients' },
];

export function ComplexityToggle({ value, onChange }: ComplexityToggleProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-secondary-100 flex items-center justify-center">
          <svg
            className="w-5 h-5 text-secondary-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Complexity</h3>
          <p className="text-sm text-gray-500">How involved should it be?</p>
        </div>
      </div>

      <div className="flex rounded-xl bg-gray-100 p-1">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`
              flex-1 py-2.5 px-3 rounded-lg text-sm font-medium
              transition-all duration-200
              ${
                value === option.value
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }
            `}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
