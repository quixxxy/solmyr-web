import { ICON_MAP } from './constants';

/**
 * Get emoji from icon name
 * @param {string} iconName - Material icon name
 * @returns {string} Emoji representation of the icon
 */
export const getIconEmoji = (iconName) => {
  return ICON_MAP[iconName] || iconName;
};

/**
 * Get device status information
 * @param {Object} device - Device object
 * @param {number} totalTasks - Total number of tasks
 * @returns {Object} Status object with status, color, and icon
 */
export const getDeviceStatus = (device, totalTasks) => {
  if (!device) return { status: 'Unknown', color: '#888', icon: '❓' };

  const completedTasks = device.completed_tasks || 0;

  if (completedTasks === totalTasks && totalTasks > 0) {
    return { status: 'Unlocked', color: '#10b981', icon: '🔓' };
  } else {
    return { status: `${completedTasks}/${totalTasks} tasks`, color: '#ef4444', icon: '🔒' };
  }
};
