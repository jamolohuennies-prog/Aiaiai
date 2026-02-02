import { Vector2, Wall, GameObject } from '../types';

export const circleCircleCollision = (
  pos1: Vector2,
  size1: number,
  pos2: Vector2,
  size2: number
): boolean => {
  const dx = pos1.x - pos2.x;
  const dy = pos1.y - pos2.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  return distance < size1 + size2;
};

export const circleRectCollision = (
  circlePos: Vector2,
  circleSize: number,
  rect: Wall
): boolean => {
  const closestX = Math.max(rect.x, Math.min(circlePos.x, rect.x + rect.width));
  const closestY = Math.max(rect.y, Math.min(circlePos.y, rect.y + rect.height));

  const dx = circlePos.x - closestX;
  const dy = circlePos.y - closestY;

  return dx * dx + dy * dy < circleSize * circleSize;
};

export const checkWallCollision = (
  obj: GameObject,
  walls: Wall[]
): Wall | null => {
  for (const wall of walls) {
    if (circleRectCollision(obj.position, obj.size, wall)) {
      return wall;
    }
  }
  return null;
};

export const resolveWallCollision = (
  obj: GameObject,
  wall: Wall
): Vector2 => {
  const closestX = Math.max(wall.x, Math.min(obj.position.x, wall.x + wall.width));
  const closestY = Math.max(wall.y, Math.min(obj.position.y, wall.y + wall.height));

  const dx = obj.position.x - closestX;
  const dy = obj.position.y - closestY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance === 0) {
    return obj.position;
  }

  const overlap = obj.size - distance;
  const pushX = (dx / distance) * overlap;
  const pushY = (dy / distance) * overlap;

  return {
    x: obj.position.x + pushX,
    y: obj.position.y + pushY,
  };
};
