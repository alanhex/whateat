import { CookingStep } from '@/types';

export function parseInstructions(instructions: string): CookingStep[] {
  if (!instructions || instructions.trim() === '') {
    return [];
  }

  let steps: string[] = [];

  const numberedPattern = /^\d+[\.\)]\s*/gm;
  if (numberedPattern.test(instructions)) {
    steps = instructions
      .split(/\d+[\.\)]\s*/)
      .filter((step) => step.trim().length > 0);
  } else {
    steps = instructions
      .split(/\r?\n/)
      .filter((step) => step.trim().length > 0);
  }

  if (steps.length === 1 && steps[0].includes('. ')) {
    const sentenceSplit = steps[0]
      .split(/(?<=[.!?])\s+(?=[A-Z])/)
      .filter((s) => s.trim().length > 10);

    if (sentenceSplit.length > 1) {
      steps = sentenceSplit;
    }
  }

  return steps.map((instruction, index) => ({
    number: index + 1,
    instruction: instruction.trim(),
    estimatedTime: estimateStepTime(instruction),
  }));
}

function estimateStepTime(instruction: string): number | undefined {
  const hourMatch = instruction.match(/(\d+)\s*hours?/i);
  if (hourMatch) {
    return parseInt(hourMatch[1]) * 60;
  }

  const minuteMatch = instruction.match(/(\d+)\s*minutes?/i);
  if (minuteMatch) {
    return parseInt(minuteMatch[1]);
  }

  return undefined;
}
