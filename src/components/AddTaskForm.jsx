import { useState } from 'react';
import PropTypes from 'prop-types';
import { ICON_OPTIONS } from '../utils/constants';

/**
 * AddTaskForm component
 * Form for adding new tasks
 */
export const AddTaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [icon, setIcon] = useState('check_circle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask(title, icon);
    setTitle('');
    setIcon('check_circle');
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="task-input"
      />
      <div className="form-controls">
        <select
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          className="icon-select"
          title="Select icon"
        >
          {ICON_OPTIONS.map(option => (
            <option key={option.name} value={option.name}>
              {option.emoji} {option.label}
            </option>
          ))}
        </select>
        <button type="submit" className="btn-add">
          <span>➕</span> Add
        </button>
      </div>
    </form>
  );
};

AddTaskForm.propTypes = {
  onAddTask: PropTypes.func.isRequired,
};
