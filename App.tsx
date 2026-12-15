import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useFonts } from 'expo-font';
import {
  Silkscreen_400Regular,
  Silkscreen_700Bold,
} from '@expo-google-fonts/silkscreen';
import {
  PixelifySans_400Regular,
  PixelifySans_500Medium,
  PixelifySans_700Bold,
} from '@expo-google-fonts/pixelify-sans';
import { GameProvider } from './src/context/GameContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { CategoryScreen } from './src/screens/CategoryScreen';
import { CountdownOverlay } from './src/screens/CountdownOverlay';
import { GameScreen } from './src/screens/GameScreen';
import { ExpansionPaywallScreen } from './src/screens/ExpansionPaywallScreen';
import { ThankYouScreen } from './src/screens/ThankYouScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { RulesScreen } from './src/screens/RulesScreen';
import { AboutScreen } from './src/screens/AboutScreen';
import { PrivacyScreen } from './src/screens/PrivacyScreen';
import { COLORS } from './src/theme/retroTheme';
import { CategoryId, ScreenName } from './src/types/game';

export default function App() {
  const [fontsLoaded] = useFonts({
    Silkscreen_400Regular,
    Silkscreen_700Bold,
    PixelifySans_400Regular,
    PixelifySans_500Medium,
    PixelifySans_700Bold,
  });

  const [currentScreen, setCurrentScreen] = useState<ScreenName>('Home');
  const [returnScreen, setReturnScreen] = useState<ScreenName>('Home');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryId>('arkadas_meclisi');
  const [gameSessionKey, setGameSessionKey] = useState(0);

  // Lock screen orientation strictly to Landscape
  useEffect(() => {
    const lockLandscape = async () => {
      try {
        await ScreenOrientation.lockAsync(
          ScreenOrientation.OrientationLock.LANDSCAPE
        );
      } catch {
        // Ignore on platforms where orientation locking is unsupported
      }
    };
    void lockLandscape();
  }, []);

  const handleSelectCategory = (
    categoryId: CategoryId,
    status: 'ready' | 'needs_expansion' | 'completed_all'
  ) => {
    setSelectedCategory(categoryId);
    if (status === 'needs_expansion') {
      setCurrentScreen('ExpansionPaywall');
    } else if (status === 'completed_all') {
      setCurrentScreen('ThankYou');
    } else {
      setCurrentScreen('Countdown');
    }
  };

  const handleStartGame = () => {
    setGameSessionKey((k) => k + 1);
    setCurrentScreen('Game');
  };

  return (
    <GameProvider fontsLoaded={fontsLoaded}>
      <View style={styles.root}>
        <StatusBar hidden />

        {currentScreen === 'Home' && (
          <HomeScreen
            onStart={() => setCurrentScreen('Category')}
            onOpenHowToPlay={() => {
              setReturnScreen('Home');
              setCurrentScreen('Rules');
            }}
            onOpenSettings={() => setCurrentScreen('Settings')}
          />
        )}

        {currentScreen === 'Category' && (
          <CategoryScreen
            onBack={() => setCurrentScreen('Home')}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {currentScreen === 'Countdown' && (
          <CountdownOverlay
            categoryId={selectedCategory}
            onComplete={handleStartGame}
          />
        )}

        {currentScreen === 'Game' && (
          <GameScreen
            key={`${selectedCategory}-${gameSessionKey}`}
            categoryId={selectedCategory}
            onBackToCategories={() => setCurrentScreen('Category')}
            onNeedsExpansion={() => setCurrentScreen('ExpansionPaywall')}
            onAllQuestionsFinished={() => setCurrentScreen('ThankYou')}
          />
        )}

        {currentScreen === 'ExpansionPaywall' && (
          <ExpansionPaywallScreen
            categoryId={selectedCategory}
            onBackToCategories={() => setCurrentScreen('Category')}
            onContinueWithExpansion={handleStartGame}
          />
        )}

        {currentScreen === 'ThankYou' && (
          <ThankYouScreen
            categoryId={selectedCategory}
            onGoHome={() => setCurrentScreen('Home')}
            onBackToCategories={() => setCurrentScreen('Category')}
          />
        )}

        {currentScreen === 'Settings' && (
          <SettingsScreen
            onBack={() => setCurrentScreen('Home')}
            onOpenPrivacy={() => {
              setReturnScreen('Settings');
              setCurrentScreen('Privacy');
            }}
            onOpenAbout={() => {
              setReturnScreen('Settings');
              setCurrentScreen('About');
            }}
          />
        )}

        {currentScreen === 'Rules' && (
          <RulesScreen onBack={() => setCurrentScreen(returnScreen)} />
        )}

        {currentScreen === 'About' && (
          <AboutScreen onBack={() => setCurrentScreen(returnScreen)} />
        )}

        {currentScreen === 'Privacy' && (
          <PrivacyScreen onClose={() => setCurrentScreen(returnScreen)} />
        )}
      </View>
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.midnightViolet,
  },
});
