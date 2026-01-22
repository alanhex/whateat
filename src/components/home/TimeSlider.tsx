import { Slider } from '@/components/ui';

interface TimeSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function TimeSlider({
  value,
  onChange,
  min = 15,
  max = 120,
}: TimeSliderProps) {
  const formatTime = (minutes: number): string => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${minutes}m`;
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
          <svg
            className="w-5 h-5 text-primary-600"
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
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Cooking Time</h3>
          <p className="text-sm text-gray-500">How much time do you have?</p>
        </div>
      </div>

      <Slider
        value={value}
        min={min}
        max={max}
        step={5}
        onChange={(e) => onChange(Number(e.target.value))}
        valueFormatter={formatTime}
      />

      <div className="flex justify-between text-xs text-gray-400 mt-2">
        <span>{formatTime(min)}</span>
        <span>{formatTime(max)}</span>
      </div>
    </div>
  );
}
