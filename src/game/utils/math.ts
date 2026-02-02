import { Vector2 } from '../types';

export const distance = (a: Vector2, b: Vector2): number => {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
};

export const normalize = (v: Vector2): Vector2 => {
  const mag = Math.sqrt(v.x * v.x + v.y * v.y);
  if (mag === 0) return { x: 0, y: 0 };
  return { x: v.x / mag, y: v.y / mag };
};

export const multiply = (v: Vector2, scalar: number): Vector2 => {
  return { x: v.x * scalar, y: v.y * scalar };
};

export const add = (a: Vector2, b: Vector2): Vector2 => {
  return { x: a.x + b.x, y: a.y + b.y };
};

export const subtract = (a: Vector2, b: Vector2): Vector2 => {
  return { x: a.x - b.x, y: a.y - b.y };
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};

export const lerp = (start: number, end: number, t: number): number => {
  return start + (end - start) * t;
};

export const randomRange = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

export const randomInt = (min: number, max: number): number => {
  return Math.floor(randomRange(min, max + 1));
};
