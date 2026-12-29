import { projectPoint } from './project-point';

it('ставит Грозный туда же, где он в вёрстке', () => {
  const { left, top } = projectPoint({ lat: 43.318, lon: 45.694 });
  expect(parseFloat(left)).toBeCloseTo(47.5, 0);
  expect(parseFloat(top)).toBeCloseTo(45.4, 0);
});
