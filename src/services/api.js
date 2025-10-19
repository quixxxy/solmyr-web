import axios from 'axios';
import { API_URL } from '../utils/constants';

/**
 * API service for Solmyr Parent Control
 */

// Task API
export const taskAPI = {
  /**
   * Get all tasks
   * @returns {Promise<Array>} List of tasks
   */
  getAll: async () => {
    const response = await axios.get(`${API_URL}/api/tasks`);
    return response.data;
  },

  /**
   * Create a new task
   * @param {string} title - Task title
   * @param {string} icon - Icon name
   * @param {number} orderIndex - Order index
   * @param {Array<number>} activeDays - Active days (optional)
   * @returns {Promise<Object>} Created task
   */
  create: async (title, icon, orderIndex, activeDays = null) => {
    const payload = {
      title,
      icon,
      order_index: orderIndex
    };

    if (activeDays !== null) {
      payload.active_days = activeDays;
    }

    const response = await axios.post(`${API_URL}/api/tasks`, payload);
    return response.data;
  },

  /**
   * Update a task
   * @param {number} taskId - Task ID
   * @param {string} title - Task title
   * @param {string} icon - Icon name
   * @param {number} orderIndex - Order index
   * @param {Array<number>} activeDays - Active days (optional)
   * @returns {Promise<Object>} Updated task
   */
  update: async (taskId, title, icon, orderIndex, activeDays = null) => {
    const payload = {
      title,
      icon,
      order_index: orderIndex
    };

    if (activeDays !== null) {
      payload.active_days = activeDays;
    }

    const response = await axios.put(`${API_URL}/api/tasks/${taskId}`, payload);
    return response.data;
  },

  /**
   * Delete a task
   * @param {number} taskId - Task ID
   * @returns {Promise<void>}
   */
  delete: async (taskId) => {
    await axios.delete(`${API_URL}/api/tasks/${taskId}`);
  },
};

// Device API
export const deviceAPI = {
  /**
   * Get all devices
   * @returns {Promise<Array>} List of devices
   */
  getAll: async () => {
    const response = await axios.get(`${API_URL}/api/devices`);
    return response.data;
  },

  /**
   * Get tasks for a specific device
   * @param {string} deviceId - Device ID
   * @returns {Promise<Array>} List of device tasks
   */
  getTasks: async (deviceId) => {
    const response = await axios.get(`${API_URL}/api/devices/${deviceId}/tasks`);
    return response.data;
  },

  /**
   * Get task history for a device
   * @param {string} deviceId - Device ID
   * @returns {Promise<Array>} List of history events
   */
  getHistory: async (deviceId) => {
    const response = await axios.get(`${API_URL}/api/devices/${deviceId}/history`);
    return response.data;
  },

  /**
   * Reset all tasks for a device
   * @param {string} deviceId - Device ID
   * @returns {Promise<void>}
   */
  reset: async (deviceId) => {
    await axios.post(`${API_URL}/api/devices/${deviceId}/reset`);
  },

  /**
   * Approve a task for a device
   * @param {string} deviceId - Device ID
   * @param {number} taskId - Task ID
   * @returns {Promise<Object>} Response data
   */
  approveTask: async (deviceId, taskId) => {
    const response = await axios.post(`${API_URL}/api/devices/${deviceId}/tasks/${taskId}/approve`);
    return response.data;
  },

  /**
   * Reject a task for a device
   * @param {string} deviceId - Device ID
   * @param {number} taskId - Task ID
   * @returns {Promise<Object>} Response data
   */
  rejectTask: async (deviceId, taskId) => {
    const response = await axios.post(`${API_URL}/api/devices/${deviceId}/tasks/${taskId}/reject`);
    return response.data;
  },
};
