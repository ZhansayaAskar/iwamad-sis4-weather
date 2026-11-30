import { describe, it, expect } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the newest city first', () => {
    expect(addRecent(['Astana'], 'Almaty')).toEqual(['Almaty', 'Astana']);
  });

  it('does not add duplicates, ignoring case', () => {
    expect(addRecent(['Astana', 'Almaty'], 'almaty')).toEqual(['almaty', 'Astana']);
  });

  it('keeps at most 5 cities', () => {
    expect(addRecent(['A', 'B', 'C', 'D', 'E'], 'F')).toEqual(['F', 'A', 'B', 'C', 'D']);
  });
});

describe('removeRecent', () => {
  it('removes a city, ignoring case', () => {
    expect(removeRecent(['Almaty', 'Astana'], 'ALMATY')).toEqual(['Astana']);
  });
});