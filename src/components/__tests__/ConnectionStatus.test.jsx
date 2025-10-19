import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ConnectionStatus } from '../ConnectionStatus';

describe('ConnectionStatus', () => {
  it('should render connected status', () => {
    render(<ConnectionStatus isConnected={true} />);
    expect(screen.getByText('Connected')).toBeInTheDocument();
  });

  it('should render disconnected status', () => {
    render(<ConnectionStatus isConnected={false} />);
    expect(screen.getByText('Disconnected')).toBeInTheDocument();
  });

  it('should apply correct CSS class when connected', () => {
    const { container } = render(<ConnectionStatus isConnected={true} />);
    const statusIndicator = container.querySelector('.status-indicator');
    expect(statusIndicator).toHaveClass('connected');
  });

  it('should apply correct CSS class when disconnected', () => {
    const { container } = render(<ConnectionStatus isConnected={false} />);
    const statusIndicator = container.querySelector('.status-indicator');
    expect(statusIndicator).toHaveClass('disconnected');
  });
});
