import { GameEngine } from '../GameEngine';

describe('GameEngine', () => {
  let gameEngine: GameEngine;

  beforeEach(() => {
    gameEngine = new GameEngine();
  });

  describe('initializeGame', () => {
    it('should initialize game with valid state', () => {
      const state = gameEngine.initializeGame();

      expect(state.player).toBeDefined();
      expect(state.player.health).toBe(100);
      expect(state.player.score).toBe(0);
      expect(state.enemies.length).toBeGreaterThan(0);
      expect(state.currentLevel).toBe(1);
      expect(state.wave).toBe(1);
      expect(state.gameOver).toBe(false);
    });

    it('should create a valid room', () => {
      const state = gameEngine.initializeGame();

      expect(state.currentRoom).toBeDefined();
      expect(state.currentRoom.width).toBeGreaterThan(0);
      expect(state.currentRoom.height).toBeGreaterThan(0);
      expect(state.currentRoom.walls.length).toBeGreaterThan(0);
    });

    it('should spawn initial enemies', () => {
      const state = gameEngine.initializeGame();

      expect(state.enemies.length).toBeGreaterThan(0);
      state.enemies.forEach(enemy => {
        expect(enemy.health).toBeGreaterThan(0);
        expect(enemy.position).toBeDefined();
        expect(enemy.type).toBeDefined();
      });
    });
  });

  describe('update', () => {
    it('should not update when game is over', () => {
      const state = gameEngine.initializeGame();
      state.gameOver = true;
      const initialEnemyCount = state.enemies.length;

      const newState = gameEngine.update(state, { x: 0, y: 0 }, null);

      expect(newState.enemies.length).toBe(initialEnemyCount);
    });

    it('should not update when game is paused', () => {
      const state = gameEngine.initializeGame();
      state.paused = true;
      const initialPlayerPos = { ...state.player.position };

      const newState = gameEngine.update(state, { x: 1, y: 0 }, null);

      expect(newState.player.position.x).toBe(initialPlayerPos.x);
      expect(newState.player.position.y).toBe(initialPlayerPos.y);
    });

    it('should update player position based on input', () => {
      const state = gameEngine.initializeGame();
      const initialX = state.player.position.x;

      const newState = gameEngine.update(state, { x: 1, y: 0 }, null);

      expect(newState.player.position.x).not.toBe(initialX);
    });
  });
});
