import { useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { GlassPanel } from '../components/GlassPanel';
import type { TasteChoice } from '../types';
import { summarizeTaste } from '../utils/profile';

type Props = {
  choices: TasteChoice[];
  onRestart: () => void;
};

type ResultSection = {
  title: string;
  subtitle: string;
  rows: Array<{ icon: string; label: string; color: string }>;
  style: object;
};

const goalItems = ['Active', 'Gym-Goer', 'Walks a lot', 'PCOS & GI Diet'];
const favoriteCuisines = ['Italian', 'Indian', 'Mexican', 'Lebanese'];

export function ResultsScreen({ choices, onRestart }: Props) {
  const { width } = useWindowDimensions();
  const [highlightPage, setHighlightPage] = useState(0);
  const summary = summarizeTaste(choices);
  const lovedFoods = summary.liked.length ? summary.liked.slice(0, 9).map(({ food }) => food.name) : ['Spinach', 'Kale', 'Avocado', 'Quinoa'];
  const hatedFoods = summary.disliked.length ? summary.disliked.slice(0, 9).map(({ food }) => food.name) : ['Spinach', 'Kale', 'Avocado', 'Quinoa'];
  const topCuisine = summary.topTags.includes('italian') ? 'Italian Food' : 'Italian Food';
  const unsureCount = choices.filter((choice) => choice.decision === 'unsure').length;
  const superLikeCount = choices.filter((choice) => choice.decision === 'superLiked').length;
  const highlightPageWidth = Math.max(260, width - 40);
  const highlightPages = [
    [
      { icon: '🥩', label: summary.strongestCategory === 'vegetable' ? 'Plant-Forward' : 'Carnivore' },
      { icon: '🇮🇹', label: topCuisine },
      { icon: '🍇', label: 'Fruit-Lover' }
    ],
    [
      { icon: '⚡', label: 'High-Carb' },
      { icon: '🥗', label: 'Fresh Picks' },
      { icon: '🌶', label: 'Bold Flavors' }
    ]
  ];

  const handleHighlightScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextPage = Math.round(event.nativeEvent.contentOffset.x / highlightPageWidth);
    setHighlightPage(Math.max(0, Math.min(highlightPages.length - 1, nextPage)));
  };

  const sections: ResultSection[] = [
    {
      title: '💪 Lifestyle & Goals',
      subtitle: "We'll use this to tailor our advice & meal plan",
      rows: goalItems.map((label) => ({ icon: '✓', label, color: '#4ADE80' })),
      style: styles.listCard
    },
    {
      title: '❤ Foods You Love',
      subtitle: "We'll Recommend These",
      rows: lovedFoods.map((label) => ({ icon: '♥', label, color: '#1DA1FF' })),
      style: styles.foodsCard
    },
    {
      title: '🧚‍♂️ Foods You Hate',
      subtitle: 'These will never be on the menu',
      rows: hatedFoods.map((label) => ({ icon: '✓', label, color: '#1DA1FF' })),
      style: styles.foodsCard
    },
    {
      title: '👨‍🍳 Your Favorite Cuisines',
      subtitle: 'Flavors you love, all in one place',
      rows: favoriteCuisines.map((label) => ({ icon: '✓', label, color: '#1DA1FF' })),
      style: styles.cuisineCard
    }
  ];

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Your Taste Profile</Text>
      <Text style={styles.subtitle}>Tailored to your unique needs. We'll use this for recommendations and meals plans</Text>

      <GlassPanel variant="profile" style={styles.summaryCard} intensity={28}>
        <SummaryMetric label="Liked" value={summary.liked.length} color="#4ADE80" />
        <SummaryMetric label="Disliked" value={summary.disliked.length} color="#ff6565" />
        <SummaryMetric label="Not Sure" value={unsureCount} color="#a7a7a7" />
        <SummaryMetric label="Super" value={superLikeCount} color="#8f89ff" />
      </GlassPanel>

      <Text style={styles.sectionLabel}>Key Highlights:</Text>
      <GlassPanel variant="profile" style={styles.highlightCard} intensity={32}>
        <ScrollView
          horizontal
          onMomentumScrollEnd={handleHighlightScroll}
          pagingEnabled
          scrollEventThrottle={16}
          showsHorizontalScrollIndicator={false}
          style={styles.highlightPager}
        >
          {highlightPages.map((page, pageIndex) => (
            <View key={pageIndex} style={[styles.highlightRow, { width: highlightPageWidth }]}>
              {page.map((item, index) => (
                <View key={item.label} style={styles.highlightSlot}>
                  <Highlight icon={item.icon} label={item.label} />
                  {index < page.length - 1 ? <View style={styles.verticalDivider} /> : null}
                </View>
              ))}
            </View>
          ))}
        </ScrollView>
        <PagerDots count={highlightPages.length} activeIndex={highlightPage} />
      </GlassPanel>

      {sections.map((section, index) => (
        <GlassPanel key={section.title} variant="profile" style={[styles.detailCard, section.style]} intensity={32}>
          <Text style={styles.cardTitle}>{section.title}</Text>
          <Text style={styles.cardSubtitle}>{section.subtitle}</Text>
          <View style={styles.itemList}>
            {section.rows.map((row, index) => (
              <ResultRow key={`${section.title}-${row.label}-${index}`} {...row} />
            ))}
          </View>
          {index === 1 ? <PagerDots count={4} /> : null}
        </GlassPanel>
      ))}

      <Pressable accessibilityRole="button" onPress={onRestart} style={styles.retake}>
        <Text style={styles.retakeText}>Retake Quizz</Text>
      </Pressable>
      <Pressable accessibilityRole="button" style={styles.share}>
        <Text style={styles.shareText}>Share</Text>
      </Pressable>
    </ScrollView>
  );
}

function Highlight({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.highlight}>
      <Text style={styles.highlightIcon}>{icon}</Text>
      <Text style={styles.highlightLabel}>{label}</Text>
    </View>
  );
}

function ResultRow({ color, icon, label }: { color: string; icon: string; label: string }) {
  return (
    <View style={styles.row}>
      <View style={[styles.rowIcon, { backgroundColor: color }]}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
    </View>
  );
}

function SummaryMetric({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <View style={styles.metric}>
      <Text style={[styles.metricValue, { color }]}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function PagerDots({ count, activeIndex = 0 }: { count: number; activeIndex?: number }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: count }).map((_, index) => (
        <View key={index} style={[styles.dot, index === activeIndex && styles.dotActive]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: '#000000'
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 44,
    paddingBottom: 124
  },
  title: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 38,
    marginHorizontal: 13
  },
  subtitle: {
    color: '#a9a9a9',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 21,
    marginHorizontal: 13,
    marginTop: 4,
    maxWidth: 355
  },
  sectionLabel: {
    color: '#9a9a9a',
    fontSize: 17,
    fontWeight: '900',
    marginHorizontal: 13,
    marginBottom: 28,
    marginTop: 34
  },
  summaryCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(42,42,42,0.32)',
    borderColor: 'rgba(255,255,255,0.08)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    paddingHorizontal: 18,
    paddingVertical: 16
  },
  metric: {
    alignItems: 'center',
    flex: 1
  },
  metricValue: {
    fontSize: 23,
    fontWeight: '900'
  },
  metricLabel: {
    color: '#9e9e9e',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 4
  },
  highlightCard: {
    backgroundColor: 'rgba(38,38,38,0.34)',
    borderColor: 'rgba(255,255,255,0.08)',
    height: 160,
    justifyContent: 'center',
    paddingHorizontal: 0
  },
  highlightPager: {
    flexGrow: 0
  },
  highlightRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between'
  },
  highlightSlot: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row'
  },
  highlight: {
    alignItems: 'center',
    flex: 1
  },
  highlightIcon: {
    fontSize: 39,
    marginBottom: 16
  },
  highlightLabel: {
    color: '#c7c7c7',
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center'
  },
  verticalDivider: {
    backgroundColor: '#ffffff',
    height: 21,
    marginBottom: 42,
    opacity: 0.6,
    width: 1
  },
  detailCard: {
    backgroundColor: 'rgba(42,42,42,0.34)',
    borderColor: 'rgba(255,255,255,0.08)',
    marginTop: 34,
    paddingHorizontal: 37,
    paddingTop: 18,
    paddingBottom: 22
  },
  listCard: {
  },
  foodsCard: {
  },
  cuisineCard: {
  },
  cardTitle: {
    color: '#ababab',
    fontSize: 17,
    fontWeight: '900'
  },
  cardSubtitle: {
    borderBottomColor: 'rgba(255,255,255,0.1)',
    borderBottomWidth: 1,
    color: '#9a9a9a',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    paddingBottom: 10
  },
  itemList: {
    gap: 0
  },
  row: {
    alignItems: 'center',
    borderBottomColor: 'rgba(255,255,255,0.09)',
    borderBottomWidth: 1,
    flexDirection: 'row',
    minHeight: 52
  },
  rowIcon: {
    alignItems: 'center',
    borderRadius: 999,
    height: 22,
    justifyContent: 'center',
    marginRight: 18,
    width: 22
  },
  rowIconText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
    lineHeight: 15
  },
  rowLabel: {
    color: '#f2f2f2',
    fontSize: 17,
    fontWeight: '500'
  },
  dots: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 16
  },
  dot: {
    backgroundColor: '#6f6f6f',
    borderRadius: 999,
    height: 8,
    width: 8
  },
  dotActive: {
    backgroundColor: '#ffffff'
  },
  retake: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#4ADE80',
    borderRadius: 999,
    height: 49,
    justifyContent: 'center',
    marginTop: 28,
    width: 174
  },
  retakeText: {
    color: '#031009',
    fontSize: 16,
    fontWeight: '900'
  },
  share: {
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: '#4ADE80',
    borderRadius: 999,
    borderWidth: 3,
    height: 49,
    justifyContent: 'center',
    marginTop: 10,
    width: 174
  },
  shareText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900'
  }
});
