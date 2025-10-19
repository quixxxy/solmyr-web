import { useEffect, useState } from 'react';
import { ConnectionStatus } from './components/ConnectionStatus';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { DeviceList } from './components/DeviceList';
import { DeviceTaskList } from './components/DeviceTaskList';
import { TaskHistory } from './components/TaskHistory';
import { WeeklyPlanner } from './components/WeeklyPlanner';
import { useTasks } from './hooks/useTasks';
import { useDevices } from './hooks/useDevices';
import { useWebSocket } from './hooks/useWebSocket';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('planner'); // 'planner' or 'monitor'

  // Custom hooks for state management
  const {
    tasks,
    setTasks,
    loadTasks,
    addTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const {
    devices,
    setDevices,
    selectedDevice,
    setSelectedDevice,
    deviceTasks,
    taskHistory,
    loadDevices,
    loadDeviceTasks,
    loadTaskHistory,
    resetDevice,
    approveTask,
    rejectTask,
  } = useDevices();

  // WebSocket connection
  const { isConnected } = useWebSocket({
    selectedDevice,
    onTasksUpdated: setTasks,
    onDevicesUpdated: setDevices,
    onDeviceTaskUpdate: (deviceId) => {
      loadDeviceTasks(deviceId);
      loadTaskHistory(deviceId);
    },
    onDeviceReset: (deviceId) => {
      loadDeviceTasks(deviceId);
    },
  });

  // Load initial data
  useEffect(() => {
    loadTasks();
    loadDevices();
  }, [loadTasks, loadDevices]);

  // Reload device tasks and history when selected device changes
  useEffect(() => {
    if (selectedDevice) {
      loadDeviceTasks(selectedDevice);
      loadTaskHistory(selectedDevice);
    }
  }, [selectedDevice, loadDeviceTasks, loadTaskHistory]);

  // Event handlers
  const handleResetDevice = (deviceId) => {
    if (confirm('Reset all tasks for this device?')) {
      resetDevice(deviceId);
    }
  };

  const handleApproveTask = (taskId) => {
    if (selectedDevice) {
      approveTask(selectedDevice, taskId);
    }
  };

  const handleRejectTask = (taskId) => {
    if (selectedDevice) {
      rejectTask(selectedDevice, taskId);
    }
  };

  const handleAddTaskWithDays = (title, icon, activeDays) => {
    addTask(title, icon, tasks.length + 1, activeDays);
  };

  const handleUpdateTaskWithDays = (taskId, title, icon, activeDays) => {
    updateTask(taskId, title, icon, activeDays);
  };

  return (
    <div className="app">
      <ConnectionStatus isConnected={isConnected} />
      <Header />

      {/* Navigation Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'planner' ? 'active' : ''}`}
            onClick={() => setActiveTab('planner')}
          >
            📅 Weekly Planner
          </button>
          <button
            className={`tab ${activeTab === 'monitor' ? 'active' : ''}`}
            onClick={() => setActiveTab('monitor')}
          >
            📊 Device Monitor
          </button>
        </div>
      </div>

      <div className="container">
        {activeTab === 'planner' ? (
          /* Weekly Planner View */
          <div className="planner-view">
            <WeeklyPlanner
              tasks={tasks}
              onAddTask={handleAddTaskWithDays}
              onUpdateTask={handleUpdateTaskWithDays}
              onDeleteTask={deleteTask}
            />
          </div>
        ) : (
          /* Device Monitor View */
          <>
            <DeviceList
              devices={devices}
              totalTasks={tasks.length}
              selectedDevice={selectedDevice}
              onSelectDevice={setSelectedDevice}
            />

            {selectedDevice && (
              <DeviceTaskList
                deviceTasks={deviceTasks}
                onReset={() => handleResetDevice(selectedDevice)}
                onApprove={handleApproveTask}
                onReject={handleRejectTask}
              />
            )}

            {selectedDevice && taskHistory.length > 0 && (
              <TaskHistory history={taskHistory} />
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;
