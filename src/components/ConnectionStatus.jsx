import PropTypes from 'prop-types';

/**
 * ConnectionStatus component
 * Displays the WebSocket connection status
 */
export const ConnectionStatus = ({ isConnected }) => {
  return (
    <div className="connection-status">
      <div className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}>
        <span className="status-dot"></span>
        {isConnected ? 'Connected' : 'Disconnected'}
      </div>
    </div>
  );
};

ConnectionStatus.propTypes = {
  isConnected: PropTypes.bool.isRequired,
};
