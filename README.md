# Solmyr Parent Control - Web Dashboard

React-based web dashboard for parents to manage tasks, monitor device status, and approve/reject completed tasks in the Solmyr parent control system.

## Features

- **Weekly Task Planner**: Create and schedule tasks for specific days of the week
- **Device Monitor**: View all registered devices and their completion status
- **Task Approval Workflow**: Approve or reject tasks claimed by children
- **Task History**: View history of task completions and approvals
- **Real-time Updates**: WebSocket connection for instant updates across all clients
- **Responsive Design**: Dark-themed UI that works on desktop and mobile

## Tech Stack

- React 19
- Vite (build tool)
- Socket.IO Client (WebSocket communication)
- Axios (HTTP requests)
- Vitest (testing framework)

## Project Structure

```
web-dashboard/
├── src/
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Global styles
│   ├── main.jsx                   # Application entry point
│   ├── components/
│   │   ├── Header.jsx             # Page header
│   │   ├── Footer.jsx             # Page footer
│   │   ├── ConnectionStatus.jsx   # WebSocket connection indicator
│   │   ├── WeeklyPlanner.jsx      # Weekly task scheduling interface
│   │   ├── DeviceList.jsx         # List of registered devices
│   │   ├── DeviceCard.jsx         # Individual device card
│   │   ├── DeviceTaskList.jsx     # Task list for selected device
│   │   ├── DeviceTaskItem.jsx     # Individual task item for device
│   │   ├── TaskHistory.jsx        # Task completion history
│   │   ├── AddTaskForm.jsx        # Form to add new tasks (deprecated)
│   │   ├── TaskList.jsx           # Task list component (deprecated)
│   │   └── TaskItem.jsx           # Individual task item (deprecated)
│   ├── hooks/
│   │   ├── useTasks.js            # Task state management
│   │   ├── useDevices.js          # Device state management
│   │   └── useWebSocket.js        # WebSocket connection management
│   ├── services/
│   │   └── api.js                 # API service layer (axios)
│   └── utils/
│       ├── constants.js           # Constants (API URL, icon mappings)
│       └── iconMapping.js         # Icon utility functions
├── package.json
└── vite.config.js
```

## Setup

### Prerequisites

- Node.js 14+ and npm
- Backend server running (see backend/README.md)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API URL in `src/utils/constants.js`:
```javascript
export const API_URL = 'http://localhost:3000';
```

3. Start the development server:
```bash
npm run dev
```

The app will start on `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Testing

Run tests:
```bash
npm test
```

Run tests with UI:
```bash
npm test:ui
```

Generate coverage report:
```bash
npm test:coverage
```

## Usage

### Weekly Planner Tab

1. **Add Tasks**:
   - Enter task name
   - Select an icon
   - Choose which days of the week the task is active
   - Use quick-select buttons for Weekdays, Weekend, or Every Day

2. **Edit Tasks**:
   - Click the edit button (pencil icon) on a task
   - Modify the task name, icon, or active days
   - Click Save to confirm changes

3. **Delete Tasks**:
   - Click the delete button (trash icon) on a task
   - Confirm the deletion

### Device Monitor Tab

1. **View Devices**:
   - See all registered Android devices
   - View completion status (e.g., "3/5 tasks completed")
   - See when device was last seen

2. **Monitor Tasks**:
   - Click on a device to view its task list
   - See which tasks are completed, pending approval, or incomplete
   - View task history below the task list

3. **Approve/Reject Tasks**:
   - When a child claims a task as complete, it appears as "Pending Approval"
   - Click "Approve" to confirm the task completion
   - Click "Reject" to reject the claim and reset the task

4. **Reset Device**:
   - Click "Reset All Tasks" to clear all completions for a device
   - Useful for daily task resets

## Components

### Core Components

#### App.jsx
Main application component that manages routing between Weekly Planner and Device Monitor views.

#### WeeklyPlanner.jsx
Interface for creating and managing tasks with weekly scheduling. Features:
- Add new tasks with day-of-week selection
- Edit existing tasks (title, icon, active days)
- Delete tasks
- Quick-select presets (Weekdays, Weekend, Every Day)

#### DeviceList.jsx
Displays all registered devices with their completion status.

#### DeviceTaskList.jsx
Shows tasks for a selected device with completion status and approval actions.

#### TaskHistory.jsx
Displays chronological history of task completions, approvals, and rejections.

#### ConnectionStatus.jsx
Visual indicator showing WebSocket connection status (green = connected, red = disconnected).

### Custom Hooks

#### useTasks()
Manages task state and operations:
- `loadTasks()` - Fetch all tasks
- `addTask(title, icon, orderIndex, activeDays)` - Create new task
- `updateTask(taskId, title, icon, activeDays)` - Update task
- `deleteTask(taskId)` - Delete task

#### useDevices()
Manages device state and operations:
- `loadDevices()` - Fetch all devices
- `loadDeviceTasks(deviceId)` - Fetch tasks for device
- `loadTaskHistory(deviceId)` - Fetch task history
- `approveTask(deviceId, taskId)` - Approve completed task
- `rejectTask(deviceId, taskId)` - Reject completed task
- `resetDevice(deviceId)` - Reset all device tasks

#### useWebSocket()
Manages WebSocket connection and real-time updates:
- Connects to backend Socket.IO server
- Listens for task updates, device updates, and task events
- Auto-reconnects on connection loss

## API Service

The `api.js` service provides two main API interfaces:

### taskAPI
- `getAll()` - Get all tasks
- `create(title, icon, orderIndex, activeDays)` - Create task
- `update(taskId, title, icon, orderIndex, activeDays)` - Update task
- `delete(taskId)` - Delete task

### deviceAPI
- `getAll()` - Get all devices
- `getTasks(deviceId)` - Get tasks for device
- `getHistory(deviceId)` - Get task history
- `reset(deviceId)` - Reset device tasks
- `approveTask(deviceId, taskId)` - Approve task
- `rejectTask(deviceId, taskId)` - Reject task

## Real-time Updates

The dashboard uses Socket.IO to receive real-time updates:

### Events Listened To:
- `tasks:updated` - Task list changed (task added/updated/deleted)
- `devices:updated` - Device list or status changed
- `task:claimed` - Child claimed a task as complete
- `task:approved` - Parent approved a task
- `task:rejected` - Parent rejected a task
- `device:unlocked` - Device unlocked (all tasks complete)
- `device:locked` - Device locked (tasks incomplete)
- `device:reset` - Device tasks reset

## Icon System

Tasks use a Material Design icon-to-emoji mapping:

Available icons:
- clean_hands: 🪥 (Brush teeth)
- menu_book: 📚 (Study/Homework)
- pets: 🐕 (Pet care)
- cleaning_services: 🧹 (Cleaning)
- piano: 🎹 (Music practice)
- sports_esports: 🎮 (Game time)
- school: 📖 (Reading)
- fitness_center: 💪 (Exercise)
- weekend: 🌴 (Weekend activity)
- check_circle: ✅ (General task)

## Styling

The app uses a dark theme with custom CSS variables defined in `App.css`:

```css
--bg-primary: #0a0a0a
--bg-secondary: #1a1a1a
--bg-tertiary: #252525
--text-primary: #ffffff
--text-secondary: #a0a0a0
--accent: #4CAF50
--accent-hover: #45a049
--danger: #f44336
--warning: #ff9800
```

The UI is designed to be:
- Full-width responsive layout
- Dark theme optimized for evening use
- High contrast for readability
- Consistent spacing and borders

## Development Tips

1. **Hot Module Replacement**: Vite supports HMR, so changes appear instantly
2. **React DevTools**: Install the React DevTools browser extension for debugging
3. **WebSocket Testing**: Check the connection status indicator in the top-right corner
4. **API Errors**: Check the browser console for error messages from API calls

## Troubleshooting

### Dashboard not loading
- Ensure backend server is running on the correct port
- Check `API_URL` in `src/utils/constants.js` matches your backend URL
- Check browser console for errors

### WebSocket not connecting
- Verify backend server is running
- Check firewall settings
- Ensure CORS is properly configured on backend

### Tasks not updating in real-time
- Check WebSocket connection status (indicator in top-right)
- Refresh the page to force a full reload
- Check browser console for WebSocket errors

### Layout issues
- Clear browser cache
- Check that all CSS files are loaded
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)

## License

ISC
