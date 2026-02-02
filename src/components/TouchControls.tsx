import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Vector2 } from '../game/types';

interface TouchControlsProps {
  onJoystickMove: (direction: Vector2) => void;
  onShoot: (direction: Vector2) => void;
  screenWidth: number;
  screenHeight: number;
}

export const TouchControls: React.FC<TouchControlsProps> = ({
  onJoystickMove,
  onShoot,
  screenWidth,
  screenHeight,
}) => {
  const [leftJoystick, setLeftJoystick] = useState<{
    active: boolean;
    startPos: Vector2;
    currentPos: Vector2;
  }>({
    active: false,
    startPos: { x: 0, y: 0 },
    currentPos: { x: 0, y: 0 },
  });

  const [rightJoystick, setRightJoystick] = useState<{
    active: boolean;
    startPos: Vector2;
    currentPos: Vector2;
  }>({
    active: false,
    startPos: { x: 0, y: 0 },
    currentPos: { x: 0, y: 0 },
  });

  const joystickRadius = 60;
  const joystickThumbRadius = 25;
  const maxDistance = 50;

  const handleLeftTouchStart = (x: number, y: number) => {
    setLeftJoystick({
      active: true,
      startPos: { x, y },
      currentPos: { x, y },
    });
  };

  const handleLeftTouchMove = (x: number, y: number) => {
    if (!leftJoystick.active) return;

    const dx = x - leftJoystick.startPos.x;
    const dy = y - leftJoystick.startPos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    let currentX = x;
    let currentY = y;

    if (distance > maxDistance) {
      const angle = Math.atan2(dy, dx);
      currentX = leftJoystick.startPos.x + Math.cos(angle) * maxDistance;
      currentY = leftJoystick.startPos.y + Math.sin(angle) * maxDistance;
    }

    setLeftJoystick(prev => ({
      ...prev,
      currentPos: { x: currentX, y: currentY },
    }));

    const finalDx = currentX - leftJoystick.startPos.x;
    const finalDy = currentY - leftJoystick.startPos.y;
    const finalDistance = Math.sqrt(finalDx * finalDx + finalDy * finalDy);

    if (finalDistance > 5) {
      onJoystickMove({
        x: finalDx / maxDistance,
        y: finalDy / maxDistance,
      });
    } else {
      onJoystickMove({ x: 0, y: 0 });
    }
  };

  const handleLeftTouchEnd = () => {
    setLeftJoystick({
      active: false,
      startPos: { x: 0, y: 0 },
      currentPos: { x: 0, y: 0 },
    });
    onJoystickMove({ x: 0, y: 0 });
  };

  const handleRightTouchStart = (x: number, y: number) => {
    setRightJoystick({
      active: true,
      startPos: { x, y },
      currentPos: { x, y },
    });
  };

  const handleRightTouchMove = (x: number, y: number) => {
    if (!rightJoystick.active) return;

    const dx = x - rightJoystick.startPos.x;
    const dy = y - rightJoystick.startPos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    let currentX = x;
    let currentY = y;

    if (distance > maxDistance) {
      const angle = Math.atan2(dy, dx);
      currentX = rightJoystick.startPos.x + Math.cos(angle) * maxDistance;
      currentY = rightJoystick.startPos.y + Math.sin(angle) * maxDistance;
    }

    setRightJoystick(prev => ({
      ...prev,
      currentPos: { x: currentX, y: currentY },
    }));

    const finalDx = currentX - rightJoystick.startPos.x;
    const finalDy = currentY - rightJoystick.startPos.y;
    const finalDistance = Math.sqrt(finalDx * finalDx + finalDy * finalDy);

    if (finalDistance > 5) {
      onShoot({
        x: finalDx / maxDistance,
        y: finalDy / maxDistance,
      });
    }
  };

  const handleRightTouchEnd = () => {
    setRightJoystick({
      active: false,
      startPos: { x: 0, y: 0 },
      currentPos: { x: 0, y: 0 },
    });
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.joystickArea, styles.leftJoystick]}
        onTouchStart={e => {
          const touch = e.nativeEvent.touches[0];
          handleLeftTouchStart(touch.pageX, touch.pageY);
        }}
        onTouchMove={e => {
          const touch = e.nativeEvent.touches[0];
          handleLeftTouchMove(touch.pageX, touch.pageY);
        }}
        onTouchEnd={handleLeftTouchEnd}
      >
        {leftJoystick.active && (
          <Svg
            style={StyleSheet.absoluteFill}
            width={screenWidth / 2}
            height={screenHeight}
          >
            <Circle
              cx={leftJoystick.startPos.x}
              cy={leftJoystick.startPos.y}
              r={joystickRadius}
              fill="#ffffff"
              opacity={0.2}
            />
            <Circle
              cx={leftJoystick.currentPos.x}
              cy={leftJoystick.currentPos.y}
              r={joystickThumbRadius}
              fill="#4488ff"
              opacity={0.6}
            />
          </Svg>
        )}
      </Pressable>

      <Pressable
        style={[styles.joystickArea, styles.rightJoystick]}
        onTouchStart={e => {
          const touch = e.nativeEvent.touches[0];
          handleRightTouchStart(touch.pageX, touch.pageY);
        }}
        onTouchMove={e => {
          const touch = e.nativeEvent.touches[0];
          handleRightTouchMove(touch.pageX, touch.pageY);
        }}
        onTouchEnd={handleRightTouchEnd}
      >
        {rightJoystick.active && (
          <Svg
            style={StyleSheet.absoluteFill}
            width={screenWidth / 2}
            height={screenHeight}
          >
            <Circle
              cx={rightJoystick.startPos.x - screenWidth / 2}
              cy={rightJoystick.startPos.y}
              r={joystickRadius}
              fill="#ffffff"
              opacity={0.2}
            />
            <Circle
              cx={rightJoystick.currentPos.x - screenWidth / 2}
              cy={rightJoystick.currentPos.y}
              r={joystickThumbRadius}
              fill="#ff4444"
              opacity={0.6}
            />
          </Svg>
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },
  joystickArea: {
    flex: 1,
  },
  leftJoystick: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  rightJoystick: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
});
