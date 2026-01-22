interface TimerWidgetProps {
  formattedTime: string;
  isRunning: boolean;
  progress: number;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSetTime: (minutes: number) => void;
}

const presetTimes = [5, 10, 15, 30];

export function TimerWidget({
  formattedTime,
  isRunning,
  progress,
  onStart,
  onPause,
  onReset,
  onSetTime,
}: TimerWidgetProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-900 mb-4 text-center">Timer</h3>

      <div className="relative w-40 h-40 mx-auto mb-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#f3f4f6"
            strokeWidth="8"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="rgb(237 117 25)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${(progress / 100) * 440} 440`}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-gray-900 font-mono">
            {formattedTime}
          </span>
        </div>
      </div>

      <div className="flex justify-center gap-2 mb-4">
        {presetTimes.map((time) => (
          <button
            key={time}
            onClick={() => onSetTime(time)}
            className="px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
          >
            {time}m
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-3">
        {isRunning ? (
          <button
            onClick={onPause}
            className="px-6 py-2 rounded-xl bg-amber-100 text-amber-700 font-medium hover:bg-amber-200 transition-colors"
          >
            Pause
          </button>
        ) : (
          <button
            onClick={onStart}
            className="px-6 py-2 rounded-xl bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors"
          >
            Start
          </button>
        )}
        <button
          onClick={onReset}
          className="px-6 py-2 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
