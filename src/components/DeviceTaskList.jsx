import PropTypes from 'prop-types';
import { DeviceTaskItem } from './DeviceTaskItem';

/**
 * DeviceTaskList component
 * Displays device-specific task list with progress bar
 */
export const DeviceTaskList = ({ deviceTasks, onReset, onApprove, onReject }) => {
  const completedCount = deviceTasks.filter(t => t.is_completed).length;
  const progress = (completedCount / deviceTasks.length) * 100;

  return (
    <div className="panel device-tasks-panel">
      <div className="panel-header">
        <h2>
          ✓ Device Tasks
          {deviceTasks.length > 0 && (
            <span className="progress-text">
              {completedCount} / {deviceTasks.length}
            </span>
          )}
        </h2>
        <button
          onClick={onReset}
          className="btn-reset"
        >
          🔄 Reset
        </button>
      </div>

      <div className="progress-bar-container">
        <div
          className="progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="device-task-list">
        {deviceTasks.map(task => (
          <DeviceTaskItem
            key={task.id}
            task={task}
            onApprove={onApprove}
            onReject={onReject}
          />
        ))}
      </div>
    </div>
  );
};

DeviceTaskList.propTypes = {
  deviceTasks: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    is_completed: PropTypes.bool,
    pending_approval: PropTypes.bool,
  })).isRequired,
  onReset: PropTypes.func.isRequired,
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};
