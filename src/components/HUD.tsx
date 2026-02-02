import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { GameState } from '../game/types';

interface HUDProps {
  gameState: GameState;
  onPause: () => void;
}

export const HUD: React.FC<HUDProps> = ({ gameState, onPause }) => {
  const { player, wave, enemiesKilled } = gameState;

  const healthPercentage = (player.health / player.maxHealth) * 100;
  
  const getHealthColor = () => {
    if (healthPercentage > 50) return '#44ff44';
    if (healthPercentage > 25) return '#ffaa44';
    return '#ff4444';
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.leftStats}>
          <Text style={styles.statText}>Score: {player.score}</Text>
          <Text style={styles.statText}>Wave: {wave}</Text>
          <Text style={styles.statText}>Kills: {enemiesKilled}</Text>
        </View>

        <Pressable style={styles.pauseButton} onPress={onPause}>
          <Text style={styles.pauseText}>⏸</Text>
        </Pressable>
      </View>

      <View style={styles.healthBarContainer}>
        <View style={styles.healthBarBackground}>
          <View
            style={[
              styles.healthBarFill,
              {
                width: `${Math.max(0, healthPercentage)}%`,
                backgroundColor: getHealthColor(),
              },
            ]}
          />
        </View>
        <Text style={styles.healthText}>
          {Math.round(player.health)} / {player.maxHealth}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingTop: 50,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  leftStats: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 10,
    borderRadius: 8,
  },
  statText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  pauseButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 10,
    borderRadius: 8,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pauseText: {
    color: '#ffffff',
    fontSize: 24,
  },
  healthBarContainer: {
    alignItems: 'center',
  },
  healthBarBackground: {
    width: '100%',
    height: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  healthBarFill: {
    height: '100%',
    borderRadius: 15,
  },
  healthText: {
    position: 'absolute',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    top: 6,
  },
});
