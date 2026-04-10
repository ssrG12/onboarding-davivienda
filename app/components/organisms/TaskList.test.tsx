import { render, screen } from '@testing-library/react';
import TaskList from './TaskList';

describe('TaskList', () => {
  it('renders a list of tasks', () => {
    const tasks = [
      { id: 1, text: 'Task 1' },
      { id: 2, text: 'Task 2' },
    ];

    render(<TaskList tasks={tasks} />);

    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });
});