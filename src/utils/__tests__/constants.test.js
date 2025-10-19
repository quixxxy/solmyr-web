import { describe, it, expect } from 'vitest';
import { API_URL, ICON_MAP, ICON_OPTIONS } from '../constants';

describe('constants', () => {
  it('should export API_URL', () => {
    expect(API_URL).toBeDefined();
    expect(typeof API_URL).toBe('string');
  });

  it('should export ICON_MAP with correct structure', () => {
    expect(ICON_MAP).toBeDefined();
    expect(typeof ICON_MAP).toBe('object');
    expect(ICON_MAP['clean_hands']).toBe('🪥');
    expect(ICON_MAP['pets']).toBe('🐕');
  });

  it('should export ICON_OPTIONS array', () => {
    expect(ICON_OPTIONS).toBeDefined();
    expect(Array.isArray(ICON_OPTIONS)).toBe(true);
    expect(ICON_OPTIONS.length).toBeGreaterThan(0);

    // Check structure of first option
    const firstOption = ICON_OPTIONS[0];
    expect(firstOption).toHaveProperty('name');
    expect(firstOption).toHaveProperty('emoji');
    expect(firstOption).toHaveProperty('label');
  });
});
