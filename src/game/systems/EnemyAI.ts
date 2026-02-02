import { Enemy, Player, Vector2, EnemyType } from '../types';
import { distance, normalize, multiply, add } from '../utils/math';

export class EnemyAI {
  updateEnemy(enemy: Enemy, player: Player, deltaTime: number): void {
    const directionToPlayer = normalize({
      x: player.position.x - enemy.position.x,
      y: player.position.y - enemy.position.y,
    });

    const distToPlayer = distance(enemy.position, player.position);

    if (distToPlayer > player.size + enemy.size + 10) {
      enemy.velocity = multiply(directionToPlayer, enemy.moveSpeed);
    } else {
      enemy.velocity = { x: 0, y: 0 };
    }

    enemy.position = add(enemy.position, multiply(enemy.velocity, deltaTime));

    const angle = Math.atan2(
      player.position.y - enemy.position.y,
      player.position.x - enemy.position.x
    );
    enemy.rotation = angle;
  }

  createEnemy(
    position: Vector2,
    type: EnemyType,
    wave: number
  ): Enemy {
    const baseHealth = 50;
    const healthMultiplier = 1 + wave * 0.2;

    switch (type) {
      case EnemyType.BASIC:
        return {
          id: `enemy-${Date.now()}-${Math.random()}`,
          position,
          velocity: { x: 0, y: 0 },
          size: 15,
          health: baseHealth * healthMultiplier,
          maxHealth: baseHealth * healthMultiplier,
          rotation: 0,
          type,
          damage: 10,
          moveSpeed: 80,
          attackCooldown: 0,
        };

      case EnemyType.FAST:
        return {
          id: `enemy-${Date.now()}-${Math.random()}`,
          position,
          velocity: { x: 0, y: 0 },
          size: 12,
          health: baseHealth * 0.6 * healthMultiplier,
          maxHealth: baseHealth * 0.6 * healthMultiplier,
          rotation: 0,
          type,
          damage: 8,
          moveSpeed: 140,
          attackCooldown: 0,
        };

      case EnemyType.TANK:
        return {
          id: `enemy-${Date.now()}-${Math.random()}`,
          position,
          velocity: { x: 0, y: 0 },
          size: 20,
          health: baseHealth * 2 * healthMultiplier,
          maxHealth: baseHealth * 2 * healthMultiplier,
          rotation: 0,
          type,
          damage: 15,
          moveSpeed: 50,
          attackCooldown: 0,
        };

      default:
        return this.createEnemy(position, EnemyType.BASIC, wave);
    }
  }
}
