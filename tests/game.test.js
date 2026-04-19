import { generateString, getRandomInt } from '../src/utils.js';

test('enemy creation simulation', () => {
  const word = generateString(5);
  expect(word.length).toBeGreaterThanOrEqual(5);
});

test('random position stays in canvas bounds', () => {
  const x = getRandomInt(0, 800);
  expect(x).toBeGreaterThanOrEqual(0);
  expect(x).toBeLessThanOrEqual(800);
});

test('multiple enemies generation', () => {
  const words = [];
  for(let i=0;i<5;i++){
    words.push(generateString(4));
  }
  expect(words.length).toBe(5);
});