import { render, screen } from '@testing-library/react';
import TaskItem from './TaskItem';

describe('TaskItem', () => {
  it('renders task text', () => {
    render(<TaskItem text="My task" />);
    expect(screen.getByText('My task')).toBeInTheDocument();
  });
});