const CATEGORY_BASE_TIMES: Record<string, number> = {
  'Breakfast': 20,
  'Starter': 20,
  'Side': 20,
  'Dessert': 30,
  'Pasta': 30,
  'Vegetarian': 35,
  'Vegan': 35,
  'Seafood': 30,
  'Chicken': 40,
  'Pork': 45,
  'Lamb': 50,
  'Beef': 50,
  'Goat': 50,
  'Miscellaneous': 35,
};

function extractTimesFromInstructions(instructions: string): number[] {
  const times: number[] = [];

  const hourMatches = instructions.match(/(\d+)\s*hours?/gi);
  if (hourMatches) {
    for (const match of hourMatches) {
      const num = parseInt(match.match(/\d+/)?.[0] || '0');
      if (num > 0 && num < 24) {
        times.push(num * 60);
      }
    }
  }

  const minuteMatches = instructions.match(/(\d+)\s*minutes?/gi);
  if (minuteMatches) {
    for (const match of minuteMatches) {
      const num = parseInt(match.match(/\d+/)?.[0] || '0');
      if (num > 0 && num < 180) {
        times.push(num);
      }
    }
  }

  return times;
}

export function estimateCookTime(
  category: string,
  ingredientCount: number,
  instructions: string
): number {
  let baseTime = CATEGORY_BASE_TIMES[category] || 35;

  if (ingredientCount > 10) {
    baseTime += 15;
  } else if (ingredientCount > 7) {
    baseTime += 10;
  }

  const extractedTimes = extractTimesFromInstructions(instructions);

  if (extractedTimes.length > 0) {
    const maxExtracted = Math.max(...extractedTimes);
    if (maxExtracted > baseTime) {
      baseTime = Math.min(maxExtracted, 180);
    }
  }

  return Math.round(baseTime / 5) * 5;
}
