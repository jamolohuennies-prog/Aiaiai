import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Modal,
  Text,
  Pressable,
} from 'react-native';
import { GameCanvas } from '../components/GameCanvas';
import { TouchControls } from '../components/TouchControls';
import { HUD } from '../components/HUD';
import { GameEngine } from '../game/systems/GameEngine';
import { GameState, Vector2 } from '../game/types';

interface GameScreenProps {
  onBackToMenu: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ onBackToMenu }) => {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [screenDimensions, setScreenDimensions] = useState(
    Dimensions.get('window')
  );

  const gameEngineRef = useRef<GameEngine>(new GameEngine());
  const joystickDirectionRef = useRef<Vector2>({ x: 0, y: 0 });
  const shootDirectionRef = useRef<Vector2 | null>(null);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setScreenDimensions(window);
    });

    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    const initialState = gameEngineRef.current.initializeGame();
    setGameState(initialState);

    const gameLoop = () => {
      setGameState(prevState => {
        if (!prevState) return prevState;
        return gameEngineRef.current.update(
          prevState,
          joystickDirectionRef.current,
          shootDirectionRef.current
        );
      });

      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const handleJoystickMove = (direction: Vector2) => {
    joystickDirectionRef.current = direction;
  };

  const handleShoot = (direction: Vector2) => {
    shootDirectionRef.current = direction;
  };

  const handlePause = () => {
    if (gameState) {
      setGameState({ ...gameState, paused: !gameState.paused });
    }
  };

  const handleRestart = () => {
    const newState = gameEngineRef.current.initializeGame();
    setGameState(newState);
  };

  if (!gameState) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <GameCanvas
        gameState={gameState}
        screenWidth={screenDimensions.width}
        screenHeight={screenDimensions.height}
      />

      <TouchControls
        onJoystickMove={handleJoystickMove}
        onShoot={handleShoot}
        screenWidth={screenDimensions.width}
        screenHeight={screenDimensions.height}
      />

      <HUD gameState={gameState} onPause={handlePause} />

      <Modal
        visible={gameState.paused && !gameState.gameOver}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>PAUSED</Text>
            <Pressable style={styles.modalButton} onPress={handlePause}>
              <Text style={styles.modalButtonText}>Resume</Text>
            </Pressable>
            <Pressable style={styles.modalButton} onPress={onBackToMenu}>
              <Text style={styles.modalButtonText}>Main Menu</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal
        visible={gameState.gameOver}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>GAME OVER</Text>
            <Text style={styles.statsText}>Final Score: {gameState.player.score}</Text>
            <Text style={styles.statsText}>Wave Reached: {gameState.wave}</Text>
            <Text style={styles.statsText}>Enemies Killed: {gameState.enemiesKilled}</Text>
            <Pressable style={styles.modalButton} onPress={handleRestart}>
              <Text style={styles.modalButtonText}>Play Again</Text>
            </Pressable>
            <Pressable style={styles.modalButton} onPress={onBackToMenu}>
              <Text style={styles.modalButtonText}>Main Menu</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1e',
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 24,
    textAlign: 'center',
    marginTop: 100,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a2e',
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
    minWidth: 300,
    borderWidth: 3,
    borderColor: '#4488ff',
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  statsText: {
    color: '#ffffff',
    fontSize: 20,
    marginBottom: 10,
  },
  modalButton: {
    backgroundColor: '#4488ff',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 15,
    width: '100%',
  },
  modalButtonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
