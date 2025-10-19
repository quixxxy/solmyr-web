import { useState, useCallback } from 'react';
import { deviceAPI } from '../services/api';

/**
 * Custom hook for managing devices
 * @returns {Object} Devices state and operations
 */
export const useDevices = () => {
  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [deviceTasks, setDeviceTasks] = useState([]);
  const [taskHistory, setTaskHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Load all devices
   */
  const loadDevices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await deviceAPI.getAll();
      setDevices(data);
    } catch (err) {
      console.error('Failed to load devices:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Load tasks for a device
   * @param {string} deviceId - Device ID
   */
  const loadDeviceTasks = useCallback(async (deviceId) => {
    setError(null);
    try {
      const data = await deviceAPI.getTasks(deviceId);
      setDeviceTasks(data);
    } catch (err) {
      console.error('Failed to load device tasks:', err);
      setError(err.message);
    }
  }, []);

  /**
   * Load task history for a device
   * @param {string} deviceId - Device ID
   */
  const loadTaskHistory = useCallback(async (deviceId) => {
    setError(null);
    try {
      const data = await deviceAPI.getHistory(deviceId);
      setTaskHistory(data);
    } catch (err) {
      console.error('Failed to load task history:', err);
      setError(err.message);
    }
  }, []);

  /**
   * Reset device tasks
   * @param {string} deviceId - Device ID
   */
  const resetDevice = useCallback(async (deviceId) => {
    setError(null);
    try {
      await deviceAPI.reset(deviceId);
      // Device tasks will be updated via WebSocket
    } catch (err) {
      console.error('Failed to reset device:', err);
      setError(err.message);
    }
  }, []);

  /**
   * Approve a task
   * @param {string} deviceId - Device ID
   * @param {number} taskId - Task ID
   */
  const approveTask = useCallback(async (deviceId, taskId) => {
    setError(null);
    try {
      await deviceAPI.approveTask(deviceId, taskId);
      // Device tasks will be updated via WebSocket
    } catch (err) {
      console.error('Failed to approve task:', err);
      setError(err.message);
    }
  }, []);

  /**
   * Reject a task
   * @param {string} deviceId - Device ID
   * @param {number} taskId - Task ID
   */
  const rejectTask = useCallback(async (deviceId, taskId) => {
    setError(null);
    try {
      await deviceAPI.rejectTask(deviceId, taskId);
      // Device tasks will be updated via WebSocket
    } catch (err) {
      console.error('Failed to reject task:', err);
      setError(err.message);
    }
  }, []);

  return {
    devices,
    setDevices, // For WebSocket updates
    selectedDevice,
    setSelectedDevice,
    deviceTasks,
    setDeviceTasks,
    taskHistory,
    setTaskHistory,
    loading,
    error,
    loadDevices,
    loadDeviceTasks,
    loadTaskHistory,
    resetDevice,
    approveTask,
    rejectTask,
  };
};
