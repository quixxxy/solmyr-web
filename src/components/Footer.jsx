import { API_URL } from '../utils/constants';

/**
 * Footer component
 * Displays app footer with API URL info
 */
export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>🌐 {API_URL} • Real-time sync via WebSocket</p>
      </div>
    </footer>
  );
};
