import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AddTaskForm } from '../AddTaskForm';

describe('AddTaskForm', () => {
  it('should render input and button', () => {
    const mockOnAdd = vi.fn();
    render(<AddTaskForm onAddTask={mockOnAdd} />);

    expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
  });

  it('should call onAddTask when form is submitted with valid input', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<AddTaskForm onAddTask={mockOnAdd} />);

    const input = screen.getByPlaceholderText('Add a new task...');
    const button = screen.getByRole('button', { name: /add/i });

    await user.type(input, 'New Task');
    await user.click(button);

    expect(mockOnAdd).toHaveBeenCalledWith('New Task', 'check_circle');
  });

  it('should clear input after submission', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<AddTaskForm onAddTask={mockOnAdd} />);

    const input = screen.getByPlaceholderText('Add a new task...');
    const button = screen.getByRole('button', { name: /add/i });

    await user.type(input, 'New Task');
    await user.click(button);

    expect(input).toHaveValue('');
  });

  it('should not call onAddTask when input is empty', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<AddTaskForm onAddTask={mockOnAdd} />);

    const button = screen.getByRole('button', { name: /add/i });
    await user.click(button);

    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  it('should allow selecting different icons', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<AddTaskForm onAddTask={mockOnAdd} />);

    const select = screen.getByTitle('Select icon');
    const input = screen.getByPlaceholderText('Add a new task...');
    const button = screen.getByRole('button', { name: /add/i });

    await user.selectOptions(select, 'pets');
    await user.type(input, 'Feed dog');
    await user.click(button);

    expect(mockOnAdd).toHaveBeenCalledWith('Feed dog', 'pets');
  });
});
