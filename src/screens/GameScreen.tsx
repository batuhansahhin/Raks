import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PixelBox } from '../components/PixelBox';
import { PixelButton } from '../components/PixelButton';
import { SoundToggleButton } from '../components/SoundToggleButton';
import { CategorySceneBackground } from '../components/svg/CategorySceneBackground';
import { PixelBackArrowIcon } from '../components/svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { getCategoryMeta, getQuestionsForCategory } from '../data/questions';
import { soundService } from '../services/sound';
import { COLORS, getFont } from '../theme/retroTheme';
import { CategoryId, Question } from '../types/game';

interface GameScreenProps {
  categoryId: CategoryId;
  onBackToCategories: () => void;
  onNeedsExpansion: () => void;
  onAllQuestionsFinished: () => void;
}

function shuffleQuestions(list: Question[]): Question[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  categoryId,
  onBackToCategories,
  onNeedsExpansion,
  onAllQuestionsFinished,
}) => {
  const {
    fontsLoaded,
    isMuted,
    toggleMute,
    entitlements,
    seenByCategory,
    markQuestionSeen,
  } = useGame();

  const category = useMemo(() => getCategoryMeta(categoryId), [categoryId]);
  const hasExpansion = entitlements.unlockedExpansions[categoryId];
  const isAdult = categoryId === 'yetiskin_18';
  const counterColor = isAdult
    ? COLORS.goldBadge
    : categoryId === 'ilk_bulusma'
      ? COLORS.campfireYellow
      : COLORS.arcadeCyan;

  const [queue, setQueue] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalPoolCount, setTotalPoolCount] = useState(0);
  const [alreadySeenBeforeSession, setAlreadySeenBeforeSession] = useState(0);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const cardAnim = useRef(new Animated.Value(1)).current;
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const pool = getQuestionsForCategory(categoryId, hasExpansion);
    const seen = seenByCategory[categoryId] ?? [];
    const unseen = pool.filter((q) => !seen.includes(q.id));

    setTotalPoolCount(pool.length);
    setAlreadySeenBeforeSession(pool.length - unseen.length);

    if (unseen.length === 0) {
      if (categoryId === 'yetiskin_18' || hasExpansion) {
        onAllQuestionsFinished();
      } else {
        onNeedsExpansion();
      }
      return;
    }

    const shuffled = shuffleQuestions(unseen);
    setQueue(shuffled);
    setCurrentIndex(0);
    void markQuestionSeen(categoryId, shuffled[0].id);
  }, [
    categoryId,
    hasExpansion,
    seenByCategory,
    markQuestionSeen,
    onNeedsExpansion,
    onAllQuestionsFinished,
  ]);

  const currentQuestion = queue[currentIndex];
  const displayNumber = Math.min(
    alreadySeenBeforeSession + currentIndex + 1,
    Math.max(totalPoolCount, 1)
  );

  const animateCardEntrance = () => {
    cardAnim.setValue(0.9);
    Animated.spring(cardAnim, {
      toValue: 1,
      friction: 6,
      tension: 120,
      useNativeDriver: true,
    }).start();
  };

  const handleNextQuestion = async () => {
    if (isAdvancing) return;
    setIsAdvancing(true);

    try {
      const nextIndex = currentIndex + 1;
      if (nextIndex >= queue.length) {
        if (categoryId === 'yetiskin_18' || hasExpansion) {
          onAllQuestionsFinished();
        } else {
          onNeedsExpansion();
        }
        return;
      }

      const nextQ = queue[nextIndex];
      setCurrentIndex(nextIndex);
      animateCardEntrance();
      await markQuestionSeen(categoryId, nextQ.id);
    } finally {
      setIsAdvancing(false);
    }
  };

  return (
    <View style={styles.container}>
      <CategorySceneBackground categoryId={categoryId} />
      <View style={styles.scrim} pointerEvents="none" />

      <SafeAreaView style={styles.safeArea}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={styles.leftHeader}>
            <Pressable
              onPress={() => {
                void soundService.play('click');
                onBackToCategories();
              }}
              style={({ pressed }) => [
                styles.backBtn,
                pressed && styles.pressed,
              ]}
              accessibilityLabel="Kategorilere Dön"
            >
              <PixelBackArrowIcon size={20} />
            </Pressable>

            <View
              style={[
                styles.categoryBadge,
                isAdult && {
                  borderColor: COLORS.goldBadge,
                  backgroundColor: 'rgba(45, 10, 30, 0.95)',
                },
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  {
                    color: isAdult ? COLORS.goldBadge : COLORS.white,
                    fontFamily: getFont('logo', fontsLoaded),
                  },
                ]}
              >
                {category.uppercaseTitle}
              </Text>
            </View>
          </View>

          <View style={styles.rightHeader}>
            <View
              style={[
                styles.counterPill,
                isAdult && {
                  borderColor: COLORS.goldBadge,
                  backgroundColor: COLORS.deepMaroon,
                },
              ]}
            >
              <Text
                style={[
                  styles.counterText,
                  { color: counterColor },
                  { fontFamily: getFont('logo', fontsLoaded) },
                ]}
              >
                {displayNumber} / {totalPoolCount}
              </Text>
            </View>
            <SoundToggleButton muted={isMuted} onToggle={toggleMute} />
          </View>
        </View>

        {/* Center Retro Violet Question Card + Arcade Pink Primary CTA */}
        <View style={styles.centerStage}>
          <Animated.View
            style={[
              styles.cardAnimContainer,
              {
                opacity: cardAnim,
                transform: [{ scale: cardAnim }],
              },
            ]}
          >
            <PixelBox
              backgroundColor={COLORS.retroViolet}
              borderColor={isAdult ? COLORS.goldBadge : COLORS.white}
              innerHighlightColor={
                isAdult
                  ? 'rgba(255, 215, 0, 0.45)'
                  : 'rgba(255, 255, 255, 0.45)'
              }
              shadowColor={COLORS.arcadeShadow}
              borderWidth={4}
              style={styles.questionBox}
              contentStyle={styles.questionBoxContent}
            >
              {currentQuestion?.tier === 'expansion' && !isAdult ? (
                <View style={styles.expansionTag}>
                  <Text
                    style={[
                      styles.expansionTagText,
                      { fontFamily: getFont('logo', fontsLoaded) },
                    ]}
                  >
                    EK PAKET
                  </Text>
                </View>
              ) : null}

              <Text
                style={[
                  styles.questionText,
                  { fontFamily: getFont('bodyBold', fontsLoaded) },
                ]}
              >
                {currentQuestion?.text ?? ''}
              </Text>
            </PixelBox>
          </Animated.View>

          <PixelButton
            title="Sonraki Soru"
            onPress={handleNextQuestion}
            variant="primary"
            soundName="cardNext"
            fontsLoaded={fontsLoaded}
            disabled={isAdvancing || !currentQuestion}
            style={styles.nextButton}
            textStyle={styles.nextButtonText}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.midnightViolet,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 11, 41, 0.30)',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 42,
    height: 42,
    backgroundColor: COLORS.retroViolet,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    transform: [{ translateY: 2 }, { translateX: 2 }],
  },
  categoryBadge: {
    backgroundColor: 'rgba(20, 11, 41, 0.9)',
    borderWidth: 2,
    borderColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryText: {
    fontSize: 12,
    letterSpacing: 0.8,
  },
  counterPill: {
    backgroundColor: COLORS.midnightViolet,
    borderWidth: 3,
    borderColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  counterText: {
    color: COLORS.campfireYellow,
    fontSize: 11,
  },
  centerStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  cardAnimContainer: {
    width: '100%',
    maxWidth: 620,
  },
  questionBox: {
    width: '100%',
  },
  questionBoxContent: {
    minHeight: 152,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 22,
  },
  expansionTag: {
    position: 'absolute',
    top: 8,
    right: 10,
    backgroundColor: COLORS.goldBadge,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  expansionTagText: {
    color: COLORS.onGoldBadge,
    fontSize: 9,
  },
  questionText: {
    color: COLORS.white,
    fontSize: 22,
    lineHeight: 32,
    textAlign: 'center',
  },
  nextButton: {
    minWidth: 260,
  },
  nextButtonText: {
    fontSize: 20,
  },
});
