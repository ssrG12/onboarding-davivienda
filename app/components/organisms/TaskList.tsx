import TaskItem from '../molecules/TaskItem';

type Task = {
  id: number;
  text: string;
};

type Props = {
  tasks: Task[];
  onDelete?: (id: number) => void;
};

export default function TaskList({ tasks, onDelete }: Props) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          text={task.text}
          onDelete={() => onDelete?.(task.id)}
        />
      ))}
    </div>
  );
}