import { describe, it, expect } from 'vitest';
import { getIconEmoji, getDeviceStatus } from '../iconMapping';

describe('iconMapping utils', () => {
  describe('getIconEmoji', () => {
    it('should return emoji for known icon names', () => {
      expect(getIconEmoji('clean_hands')).toBe('🪥');
      expect(getIconEmoji('pets')).toBe('🐕');
      expect(getIconEmoji('piano')).toBe('🎹');
    });

    it('should return the icon name if not found in map', () => {
      expect(getIconEmoji('unknown_icon')).toBe('unknown_icon');
    });
  });

  describe('getDeviceStatus', () => {
    it('should return unknown status for null device', () => {
      const status = getDeviceStatus(null, 5);
      expect(status).toEqual({
        status: 'Unknown',
        color: '#888',
        icon: '❓'
      });
    });

    it('should return unlocked status when all tasks completed', () => {
      const device = { completed_tasks: 5 };
      const status = getDeviceStatus(device, 5);
      expect(status).toEqual({
        status: 'Unlocked',
        color: '#10b981',
        icon: '🔓'
      });
    });

    it('should return locked status with task count when incomplete', () => {
      const device = { completed_tasks: 2 };
      const status = getDeviceStatus(device, 5);
      expect(status).toEqual({
        status: '2/5 tasks',
        color: '#ef4444',
        icon: '🔒'
      });
    });

    it('should handle device with no completed_tasks field', () => {
      const device = {};
      const status = getDeviceStatus(device, 5);
      expect(status).toEqual({
        status: '0/5 tasks',
        color: '#ef4444',
        icon: '🔒'
      });
    });
  });
});
