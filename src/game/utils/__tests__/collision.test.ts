import {
  circleCircleCollision,
  circleRectCollision,
} from '../collision';

describe('Collision utilities', () => {
  describe('circleCircleCollision', () => {
    it('should detect collision when circles overlap', () => {
      const result = circleCircleCollision(
        { x: 0, y: 0 },
        10,
        { x: 15, y: 0 },
        10
      );
      expect(result).toBe(true);
    });

    it('should not detect collision when circles are apart', () => {
      const result = circleCircleCollision(
        { x: 0, y: 0 },
        10,
        { x: 30, y: 0 },
        10
      );
      expect(result).toBe(false);
    });

    it('should detect collision when circles touch exactly', () => {
      const result = circleCircleCollision(
        { x: 0, y: 0 },
        10,
        { x: 20, y: 0 },
        10
      );
      expect(result).toBe(false);
    });
  });

  describe('circleRectCollision', () => {
    it('should detect collision when circle overlaps rectangle', () => {
      const result = circleRectCollision(
        { x: 10, y: 10 },
        5,
        { x: 0, y: 0, width: 20, height: 20 }
      );
      expect(result).toBe(true);
    });

    it('should not detect collision when circle is outside rectangle', () => {
      const result = circleRectCollision(
        { x: 50, y: 50 },
        5,
        { x: 0, y: 0, width: 20, height: 20 }
      );
      expect(result).toBe(false);
    });

    it('should detect collision when circle center is inside rectangle', () => {
      const result = circleRectCollision(
        { x: 10, y: 10 },
        3,
        { x: 0, y: 0, width: 20, height: 20 }
      );
      expect(result).toBe(true);
    });
  });
});
