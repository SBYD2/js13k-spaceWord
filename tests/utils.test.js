import {
  generateString,
  getRandomInt,
  rectIntersect,
  circleIntersect,
  timeToString
} from '../src/utils.js';

test('generateString returns correct length', () => {
  expect(generateString(5)).toHaveLength(5);
});

test('getRandomInt returns value in range', () => {
  const value = getRandomInt(1, 10);
  expect(value).toBeGreaterThanOrEqual(1);
  expect(value).toBeLessThanOrEqual(10);
});

test('rectIntersect detects collision', () => {
  expect(rectIntersect(0,0,10,10,5,5,10,10)).toBe(true);
});

test('circleIntersect detects collision', () => {
  expect(circleIntersect(0,0,10,5,0,10)).toBe(true);
});

test('timeToString formats correctly', () => {
  expect(timeToString(61000)).toBe("01:01:00");
});





test('generateString only contains letters', () => {
  const str = generateString(10);
  expect(str).toMatch(/^[a-z]+$/);
});

test('getRandomInt returns min when min=max', () => {
  expect(getRandomInt(5,5)).toBe(5);
});

test('rectIntersect returns false when no collision', () => {
  expect(rectIntersect(0,0,10,10,20,20,10,10)).toBe(false);
});

test('circleIntersect returns false when far apart', () => {
  expect(circleIntersect(0,0,5,100,100,5)).toBe(false);
});

test('timeToString handles zero', () => {
  expect(timeToString(0)).toBe("00:00:00");
});