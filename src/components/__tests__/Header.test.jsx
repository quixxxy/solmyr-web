import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Header } from '../Header';

describe('Header', () => {
  it('should render app title', () => {
    render(<Header />);
    expect(screen.getByText('Solmyr Parent Control')).toBeInTheDocument();
  });

  it('should render description', () => {
    render(<Header />);
    expect(screen.getByText('Manage tasks and monitor devices in real-time')).toBeInTheDocument();
  });

  it('should render header element', () => {
    const { container } = render(<Header />);
    expect(container.querySelector('header')).toBeInTheDocument();
  });
});
