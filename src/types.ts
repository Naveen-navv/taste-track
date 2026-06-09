export type Food = {
  id: number;
  name: string;
  image: string;
  category: 'protein' | 'carb' | 'vegetable' | 'other';
  tags: string[];
};

export type Cuisine = {
  id: number;
  name: string;
  emoji: string;
  description: string;
};

export type Decision = 'liked' | 'disliked' | 'unsure' | 'superLiked';

export type TasteChoice = {
  food: Food;
  decision: Decision;
};

export type ScreenName = 'intro' | 'swipe' | 'results';
