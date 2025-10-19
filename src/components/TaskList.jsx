import PropTypes from 'prop-types';
import { TaskItem } from './TaskItem';
import { AddTaskForm } from './AddTaskForm';

/**
 * TaskList component
 * Displays the master task list panel
 */
export const TaskList = ({ tasks, onAddTask, onUpdateTask, onDeleteTask }) => {
  return (
    <div className="panel tasks-panel">
      <div className="panel-header">
        <h2>📋 Master Task List</h2>
        <span className="task-count">{tasks.length} tasks</span>
      </div>

      <AddTaskForm onAddTask={onAddTask} />

      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📝</span>
            <p>No tasks yet. Add your first task above!</p>
          </div>
        ) : (
          tasks.map((task, index) => (
            <TaskItem
              key={task.id}
              task={task}
              index={index}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
  })).isRequired,
  onAddTask: PropTypes.func.isRequired,
  onUpdateTask: PropTypes.func.isRequired,
  onDeleteTask: PropTypes.func.isRequired,
};
