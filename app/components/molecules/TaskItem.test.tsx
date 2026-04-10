import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from './TaskItem';

describe('TaskItem', () => {
  it('calls onDelete when delete button is clicked', () => {
    const onDelete = jest.fn();

    render(<TaskItem text="My task" onDelete={onDelete} />);

    fireEvent.click(screen.getByText('Delete'));

    expect(onDelete).toHaveBeenCalled();
  });
});