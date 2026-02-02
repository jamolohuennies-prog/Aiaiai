import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Rect, Line } from 'react-native-svg';
import { GameState, EnemyType } from '../game/types';

interface GameCanvasProps {
  gameState: GameState;
  screenWidth: number;
  screenHeight: number;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  gameState,
  screenWidth,
  screenHeight,
}) => {
  const { player, enemies, projectiles, currentRoom } = gameState;

  const scaleX = screenWidth / currentRoom.width;
  const scaleY = screenHeight / currentRoom.height;
  const scale = Math.min(scaleX, scaleY);

  const offsetX = (screenWidth - currentRoom.width * scale) / 2;
  const offsetY = (screenHeight - currentRoom.height * scale) / 2;

  const toScreenX = (x: number) => x * scale + offsetX;
  const toScreenY = (y: number) => y * scale + offsetY;
  const toScreenSize = (size: number) => size * scale;

  const getEnemyColor = (type: EnemyType): string => {
    switch (type) {
      case EnemyType.BASIC:
        return '#ff4444';
      case EnemyType.FAST:
        return '#ff8844';
      case EnemyType.TANK:
        return '#cc2222';
      default:
        return '#ff0000';
    }
  };

  return (
    <View style={styles.container}>
      <Svg width={screenWidth} height={screenHeight} style={styles.svg}>
        <Rect
          x={toScreenX(0)}
          y={toScreenY(0)}
          width={toScreenSize(currentRoom.width)}
          height={toScreenSize(currentRoom.height)}
          fill="#1a1a2e"
        />

        {currentRoom.walls.map((wall, index) => (
          <Rect
            key={`wall-${index}`}
            x={toScreenX(wall.x)}
            y={toScreenY(wall.y)}
            width={toScreenSize(wall.width)}
            height={toScreenSize(wall.height)}
            fill="#4a4a5e"
          />
        ))}

        {projectiles.map(projectile => (
          <Circle
            key={projectile.id}
            cx={toScreenX(projectile.position.x)}
            cy={toScreenY(projectile.position.y)}
            r={toScreenSize(projectile.size)}
            fill={projectile.fromPlayer ? '#44ff44' : '#ff4444'}
          />
        ))}

        {enemies.map(enemy => (
          <React.Fragment key={enemy.id}>
            <Circle
              cx={toScreenX(enemy.position.x)}
              cy={toScreenY(enemy.position.y)}
              r={toScreenSize(enemy.size)}
              fill={getEnemyColor(enemy.type)}
            />
            <Line
              x1={toScreenX(enemy.position.x)}
              y1={toScreenY(enemy.position.y)}
              x2={toScreenX(enemy.position.x + Math.cos(enemy.rotation) * enemy.size)}
              y2={toScreenY(enemy.position.y + Math.sin(enemy.rotation) * enemy.size)}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <Rect
              x={toScreenX(enemy.position.x - enemy.size)}
              y={toScreenY(enemy.position.y - enemy.size - 10)}
              width={toScreenSize(enemy.size * 2)}
              height={toScreenSize(3)}
              fill="#333333"
            />
            <Rect
              x={toScreenX(enemy.position.x - enemy.size)}
              y={toScreenY(enemy.position.y - enemy.size - 10)}
              width={toScreenSize(enemy.size * 2 * (enemy.health / enemy.maxHealth))}
              height={toScreenSize(3)}
              fill="#ff4444"
            />
          </React.Fragment>
        ))}

        <Circle
          cx={toScreenX(player.position.x)}
          cy={toScreenY(player.position.y)}
          r={toScreenSize(player.size)}
          fill="#4488ff"
        />
        <Line
          x1={toScreenX(player.position.x)}
          y1={toScreenY(player.position.y)}
          x2={toScreenX(player.position.x + Math.cos(player.rotation) * player.size)}
          y2={toScreenY(player.position.y + Math.sin(player.rotation) * player.size)}
          stroke="#ffffff"
          strokeWidth="3"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  svg: {
    backgroundColor: '#0f0f1e',
  },
});
