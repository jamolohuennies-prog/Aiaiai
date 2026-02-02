import { Room, Wall, Door } from '../types';
import { randomInt } from '../utils/math';

export class LevelGenerator {
  private readonly ROOM_MIN_SIZE = 300;
  private readonly ROOM_MAX_SIZE = 500;
  private readonly WALL_THICKNESS = 20;

  generateLevel(levelNumber: number): Room[] {
    const roomCount = Math.min(3 + levelNumber, 10);
    const rooms: Room[] = [];

    for (let i = 0; i < roomCount; i++) {
      const room = this.generateRoom(i);
      rooms.push(room);
    }

    return rooms;
  }

  private generateRoom(_index: number): Room {
    const width = randomInt(this.ROOM_MIN_SIZE, this.ROOM_MAX_SIZE);
    const height = randomInt(this.ROOM_MIN_SIZE, this.ROOM_MAX_SIZE);
    const x = 0;
    const y = 0;

    const walls: Wall[] = [];
    const doors: Door[] = [];

    walls.push({ x, y, width, height: this.WALL_THICKNESS });
    walls.push({ x, y: y + height - this.WALL_THICKNESS, width, height: this.WALL_THICKNESS });
    walls.push({ x, y, width: this.WALL_THICKNESS, height });
    walls.push({ x: x + width - this.WALL_THICKNESS, y, width: this.WALL_THICKNESS, height });

    const doorSize = 60;
    const doorPositions = this.calculateDoorPositions(width, height, doorSize);

    doorPositions.forEach(doorPos => {
      doors.push({
        x: doorPos.x,
        y: doorPos.y,
        width: doorPos.width,
        height: doorPos.height,
        direction: doorPos.direction,
      });
    });

    this.addObstacles(walls, width, height, x, y);

    return { x, y, width, height, walls, doors };
  }

  private calculateDoorPositions(
    roomWidth: number,
    roomHeight: number,
    doorSize: number
  ): Array<{ x: number; y: number; width: number; height: number; direction: 'north' | 'south' | 'east' | 'west' }> {
    const doors: Array<{ x: number; y: number; width: number; height: number; direction: 'north' | 'south' | 'east' | 'west' }> = [];

    doors.push({
      x: roomWidth / 2 - doorSize / 2,
      y: 0,
      width: doorSize,
      height: this.WALL_THICKNESS,
      direction: 'north',
    });

    return doors;
  }

  private addObstacles(walls: Wall[], roomWidth: number, roomHeight: number, offsetX: number, offsetY: number) {
    const obstacleCount = randomInt(2, 5);

    for (let i = 0; i < obstacleCount; i++) {
      const obstacleWidth = randomInt(40, 80);
      const obstacleHeight = randomInt(40, 80);
      const x = offsetX + randomInt(60, roomWidth - 60 - obstacleWidth);
      const y = offsetY + randomInt(60, roomHeight - 60 - obstacleHeight);

      walls.push({ x, y, width: obstacleWidth, height: obstacleHeight });
    }
  }
}
