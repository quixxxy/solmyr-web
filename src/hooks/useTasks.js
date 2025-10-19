import { useState, useCallback } from 'react';
import { taskAPI } from '../services/api';

/**
 * Custom hook for managing tasks
 * @returns {Object} Tasks state and operations
 */
export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Load all tasks
   */
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskAPI.getAll();
      setTasks(data);
    } catch (err) {
      console.error('Failed to load tasks:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Add a new task
   * @param {string} title - Task title
   * @param {string} icon - Icon name
   * @param {number} orderIndex - Order index
   * @param {Array<number>} activeDays - Active days (optional)
   */
  const addTask = useCallback(async (title, icon, orderIndex, activeDays = null) => {
    if (!title.trim()) return;

    setError(null);
    try {
      await taskAPI.create(title, icon, orderIndex || tasks.length + 1, activeDays);
      // Task list will be updated via WebSocket
    } catch (err) {
      console.error('Failed to add task:', err);
      setError(err.message);
    }
  }, [tasks.length]);

  /**
   * Update a task
   * @param {number} taskId - Task ID
   * @param {string} title - Task title
   * @param {string} icon - Icon name
   * @param {Array<number>} activeDays - Active days (optional)
   */
  const updateTask = useCallback(async (taskId, title, icon, activeDays = null) => {
    if (!title.trim()) return;

    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    setError(null);
    try {
      await taskAPI.update(taskId, title, icon, task.order_index, activeDays);
      // Task list will be updated via WebSocket
    } catch (err) {
      console.error('Failed to update task:', err);
      setError(err.message);
    }
  }, [tasks]);

  /**
   * Delete a task
   * @param {number} taskId - Task ID
   */
  const deleteTask = useCallback(async (taskId) => {
    setError(null);
    try {
      await taskAPI.delete(taskId);
      // Task list will be updated via WebSocket
    } catch (err) {
      console.error('Failed to delete task:', err);
      setError(err.message);
    }
  }, []);

  return {
    tasks,
    setTasks, // For WebSocket updates
    loading,
    error,
    loadTasks,
    addTask,
    updateTask,
    deleteTask,
  };
};
