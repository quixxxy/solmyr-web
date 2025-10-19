import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { API_URL } from '../utils/constants';

/**
 * Custom hook for WebSocket connection and event handling
 * @param {Object} callbacks - Event callbacks
 * @returns {Object} WebSocket state
 */
export const useWebSocket = (callbacks = {}) => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  // Use refs to track callbacks and selected device
  const callbacksRef = useRef(callbacks);
  const selectedDeviceRef = useRef(callbacks.selectedDevice);

  // Keep refs in sync
  useEffect(() => {
    callbacksRef.current = callbacks;
    selectedDeviceRef.current = callbacks.selectedDevice;
  });

  useEffect(() => {
    const newSocket = io(API_URL);
    setSocket(newSocket);

    // Connection events
    newSocket.on('connect', () => {
      console.log('Connected to server');
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setIsConnected(false);
    });

    // Task events
    newSocket.on('tasks:updated', (updatedTasks) => {
      console.log('Tasks updated:', updatedTasks);
      callbacksRef.current.onTasksUpdated?.(updatedTasks);
    });

    // Device events
    newSocket.on('devices:updated', (updatedDevices) => {
      console.log('Devices updated:', updatedDevices);
      callbacksRef.current.onDevicesUpdated?.(updatedDevices);
    });

    // Task status events
    newSocket.on('task:claimed', ({ deviceId, taskId }) => {
      console.log(`Task ${taskId} claimed on device ${deviceId}`);
      if (selectedDeviceRef.current === deviceId) {
        callbacksRef.current.onDeviceTaskUpdate?.(deviceId);
      }
    });

    newSocket.on('task:approved', ({ deviceId, taskId }) => {
      console.log(`Task ${taskId} approved for device ${deviceId}`);
      if (selectedDeviceRef.current === deviceId) {
        callbacksRef.current.onDeviceTaskUpdate?.(deviceId);
      }
    });

    newSocket.on('task:rejected', ({ deviceId, taskId }) => {
      console.log(`Task ${taskId} rejected for device ${deviceId}`);
      if (selectedDeviceRef.current === deviceId) {
        callbacksRef.current.onDeviceTaskUpdate?.(deviceId);
      }
    });

    newSocket.on('task:uncompleted', ({ deviceId, taskId }) => {
      console.log(`Task ${taskId} uncompleted on device ${deviceId}`);
      if (selectedDeviceRef.current === deviceId) {
        callbacksRef.current.onDeviceTaskUpdate?.(deviceId);
      }
    });

    newSocket.on('device:unlocked', ({ deviceId }) => {
      console.log(`Device ${deviceId} unlocked!`);
    });

    newSocket.on('device:locked', ({ deviceId }) => {
      console.log(`Device ${deviceId} locked`);
    });

    newSocket.on('device:reset', ({ deviceId }) => {
      console.log(`Device ${deviceId} reset`);
      if (selectedDeviceRef.current === deviceId) {
        callbacksRef.current.onDeviceReset?.(deviceId);
      }
    });

    // Cleanup on unmount
    return () => newSocket.close();
  }, []); // Empty deps - only run once on mount

  return {
    socket,
    isConnected,
  };
};
