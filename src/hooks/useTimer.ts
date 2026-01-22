import { useState, useCallback, useRef, useEffect } from 'react';

interface TimerState {
  seconds: number;
  isRunning: boolean;
  initialSeconds: number;
}

export function useTimer(initialMinutes: number = 0) {
  const [state, setState] = useState<TimerState>({
    seconds: initialMinutes * 60,
    isRunning: false,
    initialSeconds: initialMinutes * 60,
  });

  const intervalRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (state.seconds <= 0) return;

    setState((prev) => ({ ...prev, isRunning: true }));

    intervalRef.current = window.setInterval(() => {
      setState((prev) => {
        if (prev.seconds <= 1) {
          clearTimer();
          return { ...prev, seconds: 0, isRunning: false };
        }
        return { ...prev, seconds: prev.seconds - 1 };
      });
    }, 1000);
  }, [state.seconds, clearTimer]);

  const pause = useCallback(() => {
    clearTimer();
    setState((prev) => ({ ...prev, isRunning: false }));
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setState((prev) => ({
      ...prev,
      seconds: prev.initialSeconds,
      isRunning: false,
    }));
  }, [clearTimer]);

  const setTime = useCallback((minutes: number) => {
    clearTimer();
    const seconds = minutes * 60;
    setState({
      seconds,
      isRunning: false,
      initialSeconds: seconds,
    });
  }, [clearTimer]);

  const addTime = useCallback((minutes: number) => {
    setState((prev) => ({
      ...prev,
      seconds: Math.max(0, prev.seconds + minutes * 60),
    }));
  }, []);

  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  const minutes = Math.floor(state.seconds / 60);
  const remainingSeconds = state.seconds % 60;

  const formattedTime = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;

  const progress = state.initialSeconds > 0
    ? ((state.initialSeconds - state.seconds) / state.initialSeconds) * 100
    : 0;

  return {
    seconds: state.seconds,
    minutes,
    remainingSeconds,
    isRunning: state.isRunning,
    isComplete: state.seconds === 0 && state.initialSeconds > 0,
    formattedTime,
    progress,
    start,
    pause,
    reset,
    setTime,
    addTime,
  };
}
