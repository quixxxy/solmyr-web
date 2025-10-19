import PropTypes from 'prop-types';
import { getIconEmoji } from '../utils/iconMapping';

/**
 * DeviceTaskItem component
 * Displays a single device task with approval controls
 */
export const DeviceTaskItem = ({ task, onApprove, onReject }) => {
  return (
    <div
      className={`device-task-item ${
        task.is_completed ? 'completed' :
        task.pending_approval ? 'pending-approval' : ''
      }`}
    >
      <div className="task-info">
        <div className={`checkbox ${
          task.is_completed ? 'checked' :
          task.pending_approval ? 'pending' : ''
        }`}>
          {task.is_completed && '✓'}
          {task.pending_approval && '?'}
        </div>
        <span className="task-icon">{getIconEmoji(task.icon)}</span>
        <span className="task-title">{task.title}</span>
      </div>
      <div className="task-status">
        {task.is_completed ? (
          <div className="approval-actions">
            <span className="status-badge completed">
              <span>✓</span> Done
            </span>
            <button
              onClick={() => onReject(task.id)}
              className="btn-unapprove"
              title="Mark as not done"
            >
              ✕ Unapprove
            </button>
          </div>
        ) : task.pending_approval ? (
          <div className="approval-actions">
            <button
              onClick={() => onApprove(task.id)}
              className="btn-approve"
              title="Approve task"
            >
              ✓ Approve
            </button>
            <button
              onClick={() => onReject(task.id)}
              className="btn-reject"
              title="Reject task"
            >
              ✕ Reject
            </button>
          </div>
        ) : (
          <div className="approval-actions">
            <span className="status-badge not-done">
              <span>⏳</span> Not Done
            </span>
            <button
              onClick={() => onApprove(task.id)}
              className="btn-approve"
              title="Mark as done"
            >
              ✓ Approve
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

DeviceTaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    is_completed: PropTypes.bool,
    pending_approval: PropTypes.bool,
  }).isRequired,
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};
