import PropTypes from 'prop-types';
import { getIconEmoji } from '../utils/iconMapping';

/**
 * TaskHistory component
 * Displays task history timeline grouped by date
 */
export const TaskHistory = ({ history }) => {
  // Group events by date
  const groupedEvents = history.slice(0, 10).reduce((grouped, event) => {
    const date = new Date(event.timestamp).toLocaleDateString();
    if (!grouped[date]) {
      grouped[date] = [];
    }
    grouped[date].push(event);
    return grouped;
  }, {});

  const getActionBadge = (action) => {
    switch (action) {
      case 'claimed': return '⏳';
      case 'approved': return '✓';
      case 'rejected': return '✕';
      case 'uncompleted': return '↩';
      default: return '•';
    }
  };

  return (
    <div className="panel history-panel">
      <div className="panel-header">
        <h2>📜 Recent Activity</h2>
        <span className="history-count">Last 10 events</span>
      </div>

      <div className="history-timeline">
        {Object.entries(groupedEvents).map(([date, events]) => (
          <div key={date} className="history-day">
            <div className="history-date">{date}</div>
            <div className="history-events">
              {events.map((event, index) => (
                <div key={event.id || index} className={`history-event action-${event.action}`}>
                  <div className="event-time">
                    {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="event-content">
                    <span className="event-icon">{getIconEmoji(event.icon)}</span>
                    <span className="event-task">{event.title}</span>
                    <span className={`event-badge action-${event.action}`}>
                      {getActionBadge(event.action)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

TaskHistory.propTypes = {
  history: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    task_id: PropTypes.number.isRequired,
    device_id: PropTypes.string.isRequired,
    action: PropTypes.string.isRequired,
    timestamp: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
  })).isRequired,
};
