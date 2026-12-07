import { describe, it, expect } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('turns 0 into Clear', () => {
    expect(describeWeather(0)).toBe('Clear');
  });

  it('turns rain codes into Rain', () => {
    expect(describeWeather(63)).toBe('Rain');
    expect(describeWeather(81)).toBe('Rain');
  });

  it('turns snow codes into Snow', () => {
    expect(describeWeather(73)).toBe('Snow');
    expect(describeWeather(86)).toBe('Snow');
  });

  it('returns Unknown for a code not in the table', () => {
    expect(describeWeather(100)).toBe('Unknown');
  });
});