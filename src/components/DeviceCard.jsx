import PropTypes from 'prop-types';
import { getDeviceStatus } from '../utils/iconMapping';

/**
 * DeviceCard component
 * Displays a single device card
 */
export const DeviceCard = ({ device, totalTasks, isSelected, onSelect }) => {
  const status = getDeviceStatus(device, totalTasks);

  return (
    <div
      className={`device-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(device.id)}
    >
      <div className="device-header">
        <div className="device-name">
          <span className="device-icon">📱</span>
          <h3>{device.name}</h3>
        </div>
        <div
          className="device-status-badge"
          style={{
            background: `${status.color}20`,
            color: status.color,
            borderColor: status.color
          }}
        >
          <span>{status.icon}</span>
          <span>{status.status}</span>
        </div>
      </div>
      <div className="device-meta">
        <span className="device-id">ID: {device.id.substring(0, 12)}...</span>
        <span className="device-time">
          🕐 {new Date(device.last_seen).toLocaleTimeString()}
        </span>
      </div>
    </div>
  );
};

DeviceCard.propTypes = {
  device: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    last_seen: PropTypes.string.isRequired,
    completed_tasks: PropTypes.number,
  }).isRequired,
  totalTasks: PropTypes.number.isRequired,
  isSelected: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
};
