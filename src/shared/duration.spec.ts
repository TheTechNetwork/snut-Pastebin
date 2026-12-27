import { formatDuration } from './duration.js';

describe('formatDuration', () => {
  it.each([
    [0, '0 seconds'],
    [1_000, '1 second'],
    [3_600_000, '1 hour'],
    [93_784_000, '1 day, 2 hours, 3 minutes, 4 seconds'],
  ])('formats %i ms', (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected);
  });
});
