import { useState } from 'react';
import PropTypes from 'prop-types';
import { ICON_OPTIONS } from '../utils/constants';
import { getIconEmoji } from '../utils/iconMapping';

/**
 * TaskItem component
 * Displays a single task with edit/delete actions
 */
export const TaskItem = ({ task, index, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editIcon, setEditIcon] = useState(task.icon);

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onUpdate(task.id, editTitle, editIcon);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditIcon(task.icon);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  return (
    <div className="task-item">
      {isEditing ? (
        // Edit mode
        <div className="task-edit-mode">
          <span className="task-number">{index + 1}</span>
          <select
            value={editIcon}
            onChange={(e) => setEditIcon(e.target.value)}
            className="task-edit-icon-select"
          >
            {ICON_OPTIONS.map(option => (
              <option key={option.name} value={option.name}>
                {option.emoji} {option.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="task-edit-input"
            autoFocus
          />
          <div className="task-edit-actions">
            <button
              onClick={handleSave}
              className="btn-save"
              title="Save"
            >
              ✓
            </button>
            <button
              onClick={handleCancel}
              className="btn-cancel"
              title="Cancel"
            >
              ✕
            </button>
          </div>
        </div>
      ) : (
        // View mode
        <>
          <div className="task-left">
            <span className="task-number">{index + 1}</span>
            <span className="task-icon">{getIconEmoji(task.icon)}</span>
            <span className="task-title">{task.title}</span>
          </div>
          <div className="task-actions">
            <button
              onClick={() => setIsEditing(true)}
              className="btn-edit"
              title="Edit task"
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className="btn-delete"
              title="Delete task"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  );
};

TaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onUpdate: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
