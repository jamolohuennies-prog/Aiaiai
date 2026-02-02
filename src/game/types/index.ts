export interface Vector2 {
  x: number;
  y: number;
}

export interface GameObject {
  id: string;
  position: Vector2;
  velocity: Vector2;
  size: number;
  health: number;
  maxHealth: number;
  rotation: number;
}

export interface Player extends GameObject {
  score: number;
  shootCooldown: number;
  moveSpeed: number;
}

export interface Enemy extends GameObject {
  type: EnemyType;
  damage: number;
  moveSpeed: number;
  attackCooldown: number;
}

export interface Projectile {
  id: string;
  position: Vector2;
  velocity: Vector2;
  size: number;
  damage: number;
  fromPlayer: boolean;
}

export interface Wall {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Room {
  x: number;
  y: number;
  width: number;
  height: number;
  walls: Wall[];
  doors: Door[];
}

export interface Door {
  x: number;
  y: number;
  width: number;
  height: number;
  direction: 'north' | 'south' | 'east' | 'west';
}

export enum EnemyType {
  BASIC = 'BASIC',
  FAST = 'FAST',
  TANK = 'TANK',
}

export interface GameState {
  player: Player;
  enemies: Enemy[];
  projectiles: Projectile[];
  currentRoom: Room;
  rooms: Room[];
  currentLevel: number;
  gameOver: boolean;
  paused: boolean;
  wave: number;
  enemiesKilled: number;
}

export interface TouchJoystick {
  active: boolean;
  startPos: Vector2;
  currentPos: Vector2;
  direction: Vector2;
}

export interface LootboxData {
  id: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  contents: LootItem[];
}

export interface LootItem {
  type: 'weapon' | 'powerup' | 'currency';
  name: string;
  value: number;
}

export interface ProgressionData {
  totalRuns: number;
  highScore: number;
  totalKills: number;
  currency: number;
  unlockedItems: string[];
}
