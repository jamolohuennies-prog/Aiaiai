import { Enemy, Room, EnemyType, Vector2 } from '../types';
import { randomRange } from '../utils/math';
import { EnemyAI } from './EnemyAI';

export class SpawnSystem {
  private enemyAI: EnemyAI;
  private lastSpawnTime: number = 0;
  private spawnInterval: number = 3000;

  constructor() {
    this.enemyAI = new EnemyAI();
  }

  spawnWave(wave: number, room: Room): Enemy[] {
    const enemies: Enemy[] = [];
    const enemyCount = 3 + wave * 2;

    for (let i = 0; i < enemyCount; i++) {
      const position = this.getRandomSpawnPosition(room);
      const type = this.getRandomEnemyType(wave);
      const enemy = this.enemyAI.createEnemy(position, type, wave);
      enemies.push(enemy);
    }

    return enemies;
  }

  shouldSpawn(currentTime: number): boolean {
    if (currentTime - this.lastSpawnTime >= this.spawnInterval) {
      this.lastSpawnTime = currentTime;
      return true;
    }
    return false;
  }

  spawnEnemy(wave: number, room: Room): Enemy {
    const position = this.getRandomSpawnPosition(room);
    const type = this.getRandomEnemyType(wave);
    return this.enemyAI.createEnemy(position, type, wave);
  }

  private getRandomSpawnPosition(room: Room): Vector2 {
    const margin = 50;
    return {
      x: randomRange(room.x + margin, room.x + room.width - margin),
      y: randomRange(room.y + margin, room.y + room.height - margin),
    };
  }

  private getRandomEnemyType(wave: number): EnemyType {
    const rand = Math.random();
    
    if (wave < 2) {
      return EnemyType.BASIC;
    } else if (wave < 4) {
      return rand < 0.7 ? EnemyType.BASIC : EnemyType.FAST;
    } else {
      if (rand < 0.5) {
        return EnemyType.BASIC;
      } else if (rand < 0.8) {
        return EnemyType.FAST;
      } else {
        return EnemyType.TANK;
      }
    }
  }

  decreaseSpawnInterval() {
    this.spawnInterval = Math.max(1500, this.spawnInterval - 200);
  }
}
