import { useState } from 'react';
import PropTypes from 'prop-types';
import { getIconEmoji } from '../utils/iconMapping';
import { ICON_OPTIONS } from '../utils/constants';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS = [1, 2, 3, 4, 5]; // Mon-Fri
const WEEKEND = [0, 6]; // Sun, Sat

/**
 * WeeklyPlanner component
 * Allows parents to schedule tasks for specific days of the week
 */
export const WeeklyPlanner = ({ tasks, onAddTask, onUpdateTask, onDeleteTask }) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskIcon, setNewTaskIcon] = useState('check_circle');
  const [newTaskDays, setNewTaskDays] = useState([1, 2, 3, 4, 5]); // Default to weekdays
  const [editingTask, setEditingTask] = useState(null);
  const [editDaysMap, setEditDaysMap] = useState({}); // Map of taskId -> editDays
  const [editTitleMap, setEditTitleMap] = useState({}); // Map of taskId -> editTitle
  const [editIconMap, setEditIconMap] = useState({}); // Map of taskId -> editIcon

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    onAddTask(newTaskTitle, newTaskIcon, newTaskDays);
    setNewTaskTitle('');
    setNewTaskIcon('check_circle');
    setNewTaskDays([1, 2, 3, 4, 5]);
  };

  const toggleDay = (day, currentDays, onChange) => {
    const days = currentDays.includes(day)
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day].sort((a, b) => a - b);
    onChange(days);
  };

  const handleQuickSelect = (preset, onChange) => {
    if (preset === 'weekdays') onChange(WEEKDAYS);
    else if (preset === 'weekend') onChange(WEEKEND);
    else onChange([0, 1, 2, 3, 4, 5, 6]);
  };

  const handleUpdateTask = (taskId) => {
    const editDays = editDaysMap[taskId];
    const editTitle = editTitleMap[taskId];
    const editIcon = editIconMap[taskId];
    if (!editDays || !editTitle || !editIcon) return;
    onUpdateTask(taskId, editTitle, editIcon, editDays);
    setEditingTask(null);
    setEditDaysMap(prev => {
      const newMap = {...prev};
      delete newMap[taskId];
      return newMap;
    });
    setEditTitleMap(prev => {
      const newMap = {...prev};
      delete newMap[taskId];
      return newMap;
    });
    setEditIconMap(prev => {
      const newMap = {...prev};
      delete newMap[taskId];
      return newMap;
    });
  };

  const handleStartEdit = (task) => {
    const activeDays = parseActiveDays(task.active_days);
    setEditingTask(task.id);
    setEditDaysMap(prev => ({...prev, [task.id]: activeDays}));
    setEditTitleMap(prev => ({...prev, [task.id]: task.title}));
    setEditIconMap(prev => ({...prev, [task.id]: task.icon}));
  };

  const handleCancelEdit = (taskId) => {
    setEditingTask(null);
    setEditDaysMap(prev => {
      const newMap = {...prev};
      delete newMap[taskId];
      return newMap;
    });
    setEditTitleMap(prev => {
      const newMap = {...prev};
      delete newMap[taskId];
      return newMap;
    });
    setEditIconMap(prev => {
      const newMap = {...prev};
      delete newMap[taskId];
      return newMap;
    });
  };

  const updateEditDays = (taskId, days) => {
    setEditDaysMap(prev => ({...prev, [taskId]: days}));
  };

  const updateEditTitle = (taskId, title) => {
    setEditTitleMap(prev => ({...prev, [taskId]: title}));
  };

  const updateEditIcon = (taskId, icon) => {
    setEditIconMap(prev => ({...prev, [taskId]: icon}));
  };

  const parseActiveDays = (activeDays) => {
    try {
      return JSON.parse(activeDays || '[0,1,2,3,4,5,6]');
    } catch {
      return [0, 1, 2, 3, 4, 5, 6];
    }
  };

  return (
    <div className="weekly-planner">
      <div className="planner-header">
        <h2>📅 Weekly Task Planner</h2>
        <p>Schedule different tasks for weekdays and weekends</p>
      </div>

      {/* Add Task Form */}
      <div className="add-task-section">
        <h3>Add New Task</h3>
        <form onSubmit={handleAddTask} className="planner-form">
          <input
            type="text"
            placeholder="Task name..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            className="task-input"
          />
          <select
            value={newTaskIcon}
            onChange={(e) => setNewTaskIcon(e.target.value)}
            className="icon-select"
          >
            {ICON_OPTIONS.map(opt => (
              <option key={opt.name} value={opt.name}>{opt.emoji} {opt.label}</option>
            ))}
          </select>

          <div className="day-selector">
            <div className="quick-select">
              <button type="button" onClick={() => handleQuickSelect('weekdays', setNewTaskDays)} className="btn-quick">Weekdays</button>
              <button type="button" onClick={() => handleQuickSelect('weekend', setNewTaskDays)} className="btn-quick">Weekend</button>
              <button type="button" onClick={() => handleQuickSelect('all', setNewTaskDays)} className="btn-quick">Every Day</button>
            </div>
            <div className="day-buttons">
              {DAYS.map((day, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`day-btn ${newTaskDays.includes(idx) ? 'active' : ''}`}
                  onClick={() => toggleDay(idx, newTaskDays, setNewTaskDays)}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-add">➕ Add Task</button>
        </form>
      </div>

      {/* Task List */}
      <div className="tasks-schedule">
        <h3>Task Schedule</h3>
        {tasks.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📝</span>
            <p>No tasks yet. Create your first task above!</p>
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => {
              const activeDays = parseActiveDays(task.active_days);
              const isEditing = editingTask === task.id;
              const editDays = editDaysMap[task.id] || activeDays;
              const editTitle = editTitleMap[task.id] || task.title;
              const editIcon = editIconMap[task.id] || task.icon;

              return (
                <div key={task.id} className="task-schedule-item">
                  <div className="task-info-row">
                    <span className="task-icon">{getIconEmoji(task.icon)}</span>
                    <span className="task-title">{task.title}</span>
                    <div className="task-actions-compact">
                      <button
                        onClick={() => isEditing ? handleCancelEdit(task.id) : handleStartEdit(task)}
                        className="btn-edit-small"
                        title={isEditing ? "Cancel" : "Edit task"}
                      >
                        {isEditing ? '✕' : '✏️'}
                      </button>
                      <button
                        onClick={() => confirm(`Delete "${task.title}"?`) && onDeleteTask(task.id)}
                        className="btn-delete-small"
                        title="Delete task"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="edit-schedule">
                      <div className="task-edit-inputs">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => updateEditTitle(task.id, e.target.value)}
                          className="task-input"
                          placeholder="Task name..."
                        />
                        <select
                          value={editIcon}
                          onChange={(e) => updateEditIcon(task.id, e.target.value)}
                          className="icon-select"
                        >
                          {ICON_OPTIONS.map(opt => (
                            <option key={opt.name} value={opt.name}>{opt.emoji} {opt.label}</option>
                          ))}
                        </select>
                      </div>
                      <div className="quick-select">
                        <button onClick={() => updateEditDays(task.id, WEEKDAYS)} className="btn-quick">Weekdays</button>
                        <button onClick={() => updateEditDays(task.id, WEEKEND)} className="btn-quick">Weekend</button>
                        <button onClick={() => updateEditDays(task.id, [0, 1, 2, 3, 4, 5, 6])} className="btn-quick">Every Day</button>
                      </div>
                      <div className="day-buttons">
                        {DAYS.map((day, idx) => (
                          <button
                            key={idx}
                            className={`day-btn ${editDays.includes(idx) ? 'active' : ''}`}
                            onClick={() => {
                              const newDays = editDays.includes(idx)
                                ? editDays.filter(d => d !== idx)
                                : [...editDays, idx].sort((a, b) => a - b);
                              updateEditDays(task.id, newDays);
                            }}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                      <button onClick={() => handleUpdateTask(task.id)} className="btn-save-small">
                        ✓ Save
                      </button>
                    </div>
                  ) : (
                    <div className="day-indicators">
                      {DAYS.map((day, idx) => (
                        <span
                          key={idx}
                          className={`day-indicator ${activeDays.includes(idx) ? 'active' : ''}`}
                          title={activeDays.includes(idx) ? `Active on ${day}` : `Inactive on ${day}`}
                        >
                          {day}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

WeeklyPlanner.propTypes = {
  tasks: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    active_days: PropTypes.string,
  })).isRequired,
  onAddTask: PropTypes.func.isRequired,
  onUpdateTask: PropTypes.func.isRequired,
  onDeleteTask: PropTypes.func.isRequired,
};
