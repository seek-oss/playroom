import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { formatAsRelative } from './formatAsRelative';

const now = new Date('2026-12-24T00:00:00Z');
const secondsFromNow = (seconds: number) =>
  new Date(now.getTime() + seconds * 1000);

describe('formatAsRelative', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(now);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    { seconds: -30, expected: '30s ago' },
    // Past dates must truncate towards zero like future dates do, rather
    // than rounding away from zero to the next unit.
    { seconds: -61, expected: '1m ago' },
    { seconds: -3599, expected: '59m ago' },
    { seconds: -3600, expected: '1h ago' },
    { seconds: -86399, expected: '23h ago' },
    { seconds: -(6 * 86400 + 23 * 3600), expected: '6d ago' },
    { seconds: 61, expected: 'in 1m' },
    { seconds: 3599, expected: 'in 59m' },
  ])(
    'formats $seconds seconds from now as "$expected"',
    ({ seconds, expected }) => {
      expect(formatAsRelative(secondsFromNow(seconds))).toBe(expected);
    },
  );
});
