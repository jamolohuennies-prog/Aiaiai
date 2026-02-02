import {
  distance,
  normalize,
  multiply,
  add,
  subtract,
  clamp,
  lerp,
  randomRange,
  randomInt,
} from '../math';

describe('Math utilities', () => {
  describe('distance', () => {
    it('should calculate distance between two points', () => {
      const result = distance({ x: 0, y: 0 }, { x: 3, y: 4 });
      expect(result).toBe(5);
    });

    it('should return 0 for same points', () => {
      const result = distance({ x: 5, y: 5 }, { x: 5, y: 5 });
      expect(result).toBe(0);
    });
  });

  describe('normalize', () => {
    it('should normalize a vector', () => {
      const result = normalize({ x: 3, y: 4 });
      expect(result.x).toBeCloseTo(0.6);
      expect(result.y).toBeCloseTo(0.8);
    });

    it('should return zero vector for zero input', () => {
      const result = normalize({ x: 0, y: 0 });
      expect(result.x).toBe(0);
      expect(result.y).toBe(0);
    });
  });

  describe('multiply', () => {
    it('should multiply vector by scalar', () => {
      const result = multiply({ x: 2, y: 3 }, 4);
      expect(result.x).toBe(8);
      expect(result.y).toBe(12);
    });
  });

  describe('add', () => {
    it('should add two vectors', () => {
      const result = add({ x: 1, y: 2 }, { x: 3, y: 4 });
      expect(result.x).toBe(4);
      expect(result.y).toBe(6);
    });
  });

  describe('subtract', () => {
    it('should subtract two vectors', () => {
      const result = subtract({ x: 5, y: 7 }, { x: 2, y: 3 });
      expect(result.x).toBe(3);
      expect(result.y).toBe(4);
    });
  });

  describe('clamp', () => {
    it('should clamp value within range', () => {
      expect(clamp(5, 0, 10)).toBe(5);
      expect(clamp(-5, 0, 10)).toBe(0);
      expect(clamp(15, 0, 10)).toBe(10);
    });
  });

  describe('lerp', () => {
    it('should interpolate between values', () => {
      expect(lerp(0, 10, 0.5)).toBe(5);
      expect(lerp(0, 10, 0)).toBe(0);
      expect(lerp(0, 10, 1)).toBe(10);
    });
  });

  describe('randomRange', () => {
    it('should return value within range', () => {
      for (let i = 0; i < 100; i++) {
        const result = randomRange(5, 10);
        expect(result).toBeGreaterThanOrEqual(5);
        expect(result).toBeLessThanOrEqual(10);
      }
    });
  });

  describe('randomInt', () => {
    it('should return integer within range', () => {
      for (let i = 0; i < 100; i++) {
        const result = randomInt(1, 5);
        expect(result).toBeGreaterThanOrEqual(1);
        expect(result).toBeLessThanOrEqual(5);
        expect(Number.isInteger(result)).toBe(true);
      }
    });
  });
});
