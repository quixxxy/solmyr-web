import PropTypes from 'prop-types';
import { DeviceCard } from './DeviceCard';

/**
 * DeviceList component
 * Displays the connected devices panel
 */
export const DeviceList = ({ devices, totalTasks, selectedDevice, onSelectDevice }) => {
  return (
    <div className="panel devices-panel">
      <div className="panel-header">
        <h2>📱 Connected Devices</h2>
        <span className="device-count">{devices.length} devices</span>
      </div>

      {devices.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📱</span>
          <p>No devices connected</p>
          <small>Launch the Android app to connect a device</small>
        </div>
      ) : (
        <div className="device-list">
          {devices.map(device => (
            <DeviceCard
              key={device.id}
              device={device}
              totalTasks={totalTasks}
              isSelected={selectedDevice === device.id}
              onSelect={onSelectDevice}
            />
          ))}
        </div>
      )}
    </div>
  );
};

DeviceList.propTypes = {
  devices: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    last_seen: PropTypes.string.isRequired,
    completed_tasks: PropTypes.number,
  })).isRequired,
  totalTasks: PropTypes.number.isRequired,
  selectedDevice: PropTypes.string,
  onSelectDevice: PropTypes.func.isRequired,
};
