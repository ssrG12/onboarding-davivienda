import { render, screen, fireEvent } from '@testing-library/react';
import TaskList from './TaskList';

describe('TaskList', () => {
  it('removes a task when delete is clicked', () => {
    const tasks = [{ id: 1, text: 'Task 1' }];
    const onDelete = jest.fn();

    render(<TaskList tasks={tasks} onDelete={onDelete} />);

    fireEvent.click(screen.getByText('Delete'));

    expect(onDelete).toHaveBeenCalledWith(1);
  });
});