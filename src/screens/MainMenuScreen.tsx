import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

interface MainMenuScreenProps {
  onStartGame: () => void;
}

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  onStartGame,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>ROGUELIKE</Text>
        <Text style={styles.subtitle}>Mobile Action</Text>

        <View style={styles.buttonContainer}>
          <Pressable style={styles.button} onPress={onStartGame}>
            <Text style={styles.buttonText}>START GAME</Text>
          </Pressable>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>HOW TO PLAY</Text>
            <Text style={styles.infoText}>
              • Left side: Move your character{'\n'}
              • Right side: Aim and shoot{'\n'}
              • Survive waves of enemies{'\n'}
              • Collect points and progress{'\n'}
            </Text>
          </View>

          <View style={styles.featuresBox}>
            <Text style={styles.featureText}>✓ Procedural levels</Text>
            <Text style={styles.featureText}>✓ Multiple enemy types</Text>
            <Text style={styles.featureText}>✓ Progressive difficulty</Text>
            <Text style={styles.featureText}>✓ Endless waves</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1e',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#4488ff',
    marginBottom: 10,
    textShadowColor: '#4488ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontSize: 24,
    color: '#ffffff',
    marginBottom: 60,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#4488ff',
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 15,
    marginBottom: 40,
    width: '100%',
    shadowColor: '#4488ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  infoTitle: {
    color: '#4488ff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 24,
  },
  featuresBox: {
    backgroundColor: 'rgba(68, 136, 255, 0.1)',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    borderWidth: 1,
    borderColor: '#4488ff',
  },
  featureText: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 8,
  },
});
