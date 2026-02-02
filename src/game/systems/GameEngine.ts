import {
  GameState,
  Player,
  Projectile,
  Vector2,
} from '../types';
import { LevelGenerator } from './LevelGenerator';
import { EnemyAI } from './EnemyAI';
import { SpawnSystem } from './SpawnSystem';
import {
  normalize,
  multiply,
  add,
  clamp,
} from '../utils/math';
import {
  circleCircleCollision,
  checkWallCollision,
  resolveWallCollision,
} from '../utils/collision';

export class GameEngine {
  private levelGenerator: LevelGenerator;
  private enemyAI: EnemyAI;
  private spawnSystem: SpawnSystem;
  private lastUpdateTime: number = Date.now();

  constructor() {
    this.levelGenerator = new LevelGenerator();
    this.enemyAI = new EnemyAI();
    this.spawnSystem = new SpawnSystem();
  }

  initializeGame(): GameState {
    const rooms = this.levelGenerator.generateLevel(1);
    const currentRoom = rooms[0];

    const player: Player = {
      id: 'player',
      position: {
        x: currentRoom.width / 2,
        y: currentRoom.height / 2,
      },
      velocity: { x: 0, y: 0 },
      size: 15,
      health: 100,
      maxHealth: 100,
      rotation: 0,
      score: 0,
      shootCooldown: 0,
      moveSpeed: 150,
    };

    const enemies = this.spawnSystem.spawnWave(1, currentRoom);

    return {
      player,
      enemies,
      projectiles: [],
      currentRoom,
      rooms,
      currentLevel: 1,
      gameOver: false,
      paused: false,
      wave: 1,
      enemiesKilled: 0,
    };
  }

  update(state: GameState, joystickDir: Vector2, shootDir: Vector2 | null): GameState {
    if (state.gameOver || state.paused) {
      return state;
    }

    const currentTime = Date.now();
    const deltaTime = Math.min((currentTime - this.lastUpdateTime) / 1000, 0.1);
    this.lastUpdateTime = currentTime;

    const newState = { ...state };

    this.updatePlayer(newState, joystickDir, deltaTime);
    
    if (shootDir) {
      this.handleShooting(newState, shootDir);
    }

    this.updateEnemies(newState, deltaTime);
    this.updateProjectiles(newState, deltaTime);
    this.checkCollisions(newState);

    if (newState.enemies.length === 0) {
      this.startNewWave(newState);
    }

    if (this.spawnSystem.shouldSpawn(currentTime) && newState.enemies.length < 20) {
      const newEnemy = this.spawnSystem.spawnEnemy(newState.wave, newState.currentRoom);
      newState.enemies.push(newEnemy);
    }

    if (newState.player.health <= 0) {
      newState.gameOver = true;
    }

    return newState;
  }

  private updatePlayer(state: GameState, direction: Vector2, deltaTime: number) {
    if (direction.x !== 0 || direction.y !== 0) {
      const normalizedDir = normalize(direction);
      state.player.velocity = multiply(normalizedDir, state.player.moveSpeed);
      state.player.rotation = Math.atan2(normalizedDir.y, normalizedDir.x);
    } else {
      state.player.velocity = { x: 0, y: 0 };
    }

    let newPosition = add(
      state.player.position,
      multiply(state.player.velocity, deltaTime)
    );

    const tempPlayer = { ...state.player, position: newPosition };
    const wallCollision = checkWallCollision(tempPlayer, state.currentRoom.walls);

    if (wallCollision) {
      newPosition = resolveWallCollision(tempPlayer, wallCollision);
    }

    newPosition.x = clamp(
      newPosition.x,
      state.player.size,
      state.currentRoom.width - state.player.size
    );
    newPosition.y = clamp(
      newPosition.y,
      state.player.size,
      state.currentRoom.height - state.player.size
    );

    state.player.position = newPosition;

    if (state.player.shootCooldown > 0) {
      state.player.shootCooldown -= deltaTime;
    }
  }

  private handleShooting(state: GameState, direction: Vector2) {
    if (state.player.shootCooldown <= 0) {
      const normalizedDir = normalize(direction);
      
      if (normalizedDir.x !== 0 || normalizedDir.y !== 0) {
        const projectile: Projectile = {
          id: `proj-${Date.now()}-${Math.random()}`,
          position: { ...state.player.position },
          velocity: multiply(normalizedDir, 300),
          size: 5,
          damage: 25,
          fromPlayer: true,
        };

        state.projectiles.push(projectile);
        state.player.shootCooldown = 0.3;
      }
    }
  }

  private updateEnemies(state: GameState, deltaTime: number) {
    state.enemies.forEach(enemy => {
      this.enemyAI.updateEnemy(enemy, state.player, deltaTime);

      const wallCollision = checkWallCollision(enemy, state.currentRoom.walls);
      if (wallCollision) {
        enemy.position = resolveWallCollision(enemy, wallCollision);
      }

      if (circleCircleCollision(enemy.position, enemy.size, state.player.position, state.player.size)) {
        state.player.health -= enemy.damage * deltaTime;
      }
    });
  }

  private updateProjectiles(state: GameState, deltaTime: number) {
    state.projectiles = state.projectiles.filter(projectile => {
      projectile.position = add(
        projectile.position,
        multiply(projectile.velocity, deltaTime)
      );

      if (
        projectile.position.x < 0 ||
        projectile.position.x > state.currentRoom.width ||
        projectile.position.y < 0 ||
        projectile.position.y > state.currentRoom.height
      ) {
        return false;
      }

      const wallCollision = checkWallCollision(
        {
          ...projectile,
          health: 1,
          maxHealth: 1,
          rotation: 0,
          velocity: projectile.velocity,
          id: projectile.id,
        },
        state.currentRoom.walls
      );

      if (wallCollision) {
        return false;
      }

      return true;
    });
  }

  private checkCollisions(state: GameState) {
    const enemiesToRemove: string[] = [];
    const projectilesToRemove: string[] = [];

    state.projectiles.forEach(projectile => {
      if (!projectile.fromPlayer) return;

      state.enemies.forEach(enemy => {
        if (
          circleCircleCollision(
            projectile.position,
            projectile.size,
            enemy.position,
            enemy.size
          )
        ) {
          enemy.health -= projectile.damage;

          if (enemy.health <= 0) {
            enemiesToRemove.push(enemy.id);
            state.player.score += 100;
            state.enemiesKilled += 1;
          }

          projectilesToRemove.push(projectile.id);
        }
      });
    });

    state.enemies = state.enemies.filter(e => !enemiesToRemove.includes(e.id));
    state.projectiles = state.projectiles.filter(
      p => !projectilesToRemove.includes(p.id)
    );
  }

  private startNewWave(state: GameState) {
    state.wave += 1;
    const newEnemies = this.spawnSystem.spawnWave(state.wave, state.currentRoom);
    state.enemies = newEnemies;
    this.spawnSystem.decreaseSpawnInterval();

    if (state.wave % 3 === 0) {
      state.currentLevel += 1;
      const newRooms = this.levelGenerator.generateLevel(state.currentLevel);
      state.rooms = newRooms;
      state.currentRoom = newRooms[0];
      state.player.position = {
        x: state.currentRoom.width / 2,
        y: state.currentRoom.height / 2,
      };
    }
  }
}
