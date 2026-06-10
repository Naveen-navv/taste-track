import { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomNav } from './src/components/BottomNav';
import { GradientShell } from './src/components/GradientShell';
import data from './src/data/foods.json';
import { IntroScreen } from './src/screens/IntroScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { SwipeScreen } from './src/screens/SwipeScreen';
import type { Decision, Food, ScreenName, TasteChoice } from './src/types';

const foods = data.foods as Food[];

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [choices, setChoices] = useState<TasteChoice[]>([]);

  const likedCount = useMemo(
    () => choices.filter((choice) => choice.decision === 'liked' || choice.decision === 'superLiked').length,
    [choices]
  );
  const dislikedCount = useMemo(
    () => choices.filter((choice) => choice.decision === 'disliked').length,
    [choices]
  );

  const handleChoice = (decision: Decision) => {
    const food = foods[currentIndex];
    if (!food) {
      setScreen('results');
      return;
    }

    setChoices((previous) => [
      ...previous,
      { food, decision }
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

  const undoLastChoice = () => {
    setChoices((previous) => {
      if (!previous.length) {
        return previous;
      }
      setCurrentIndex((index) => Math.max(0, index - 1));
      return previous.slice(0, -1);
    });
    setScreen('swipe');
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GradientShell variant={screen === 'results' ? 'plain' : 'ambient'}>
        <StatusBar style="light" />
        {screen === 'intro' ? <IntroScreen onStart={() => setScreen('swipe')} /> : null}
        {screen === 'swipe' ? (
          <SwipeScreen
            foods={foods}
            currentIndex={currentIndex}
            likedCount={likedCount}
            dislikedCount={dislikedCount}
            canUndo={choices.length > 0}
            onChoose={handleChoice}
            onUndo={undoLastChoice}
          />
        ) : null}
        {screen === 'results' ? <ResultsScreen choices={choices} onRestart={restart} /> : null}
        <BottomNav active={screen} onNavigate={setScreen} />
      </GradientShell>
    </GestureHandlerRootView>
  );
}
