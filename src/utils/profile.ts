import type { TasteChoice } from '../types';

export function summarizeTaste(choices: TasteChoice[]) {
  const liked = choices.filter((choice) => choice.decision === 'liked');
  const disliked = choices.filter((choice) => choice.decision === 'disliked');
  const tagScores = new Map<string, number>();
  const categoryScores = new Map<string, number>();

  choices.forEach(({ food, decision }) => {
    const weight = decision === 'liked' ? 1 : -1;
    categoryScores.set(food.category, (categoryScores.get(food.category) ?? 0) + weight);
    food.tags.forEach((tag) => tagScores.set(tag, (tagScores.get(tag) ?? 0) + weight));
  });

  const topTags = [...tagScores.entries()]
    .sort((a, b) => b[1] - a[1])
    .filter(([, score]) => score > 0)
    .slice(0, 4)
    .map(([tag]) => tag);

  const strongestCategory = [...categoryScores.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'balanced';

  return {
    liked,
    disliked,
    topTags,
    strongestCategory,
    headline:
      liked.length >= disliked.length
        ? 'Curious, flexible eater'
        : 'Selective taste builder'
  };
}
