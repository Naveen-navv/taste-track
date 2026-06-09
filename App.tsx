import { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomNav } from './src/components/BottomNav';
import { GradientShell } from './src/components/GradientShell';
import data from './src/data/foods.json';
import { IntroScreen } from './src/screens/IntroScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { SwipeScreen } from './src/screens/SwipeScreen';
import type { Food, ScreenName, TasteChoice } from './src/types';

const foods = data.foods as Food[];

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [choices, setChoices] = useState<TasteChoice[]>([]);

  const likedCount = useMemo(() => choices.filter((choice) => choice.decision === 'liked').length, [choices]);
  const dislikedCount = choices.length - likedCount;

  const handleChoice = (liked: boolean) => {
    const food = foods[currentIndex];
    if (!food) {
      setScreen('results');
      return;
    }

    setChoices((previous) => [
      ...previous,
      { food, decision: liked ? 'liked' : 'disliked' }
    ]);

    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    if (nextIndex >= foods.length) {
      setScreen('results');
    }
  };

  const restart = () => {
    setChoices([]);
    setCurrentIndex(0);
    setScreen('swipe');
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GradientShell>
        <StatusBar style="light" />
        {screen === 'intro' ? <IntroScreen onStart={() => setScreen('swipe')} /> : null}
        {screen === 'swipe' ? (
          <SwipeScreen
            foods={foods}
            currentIndex={currentIndex}
            likedCount={likedCount}
            dislikedCount={dislikedCount}
            onChoose={handleChoice}
          />
        ) : null}
        {screen === 'results' ? <ResultsScreen choices={choices} onRestart={restart} /> : null}
        <BottomNav active={screen} onNavigate={setScreen} />
      </GradientShell>
    </GestureHandlerRootView>
  );
}
