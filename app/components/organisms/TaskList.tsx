import TaskItem from '../molecules/TaskItem';

type Task = {
  id: number;
  text: string;
};

type Props = {
  tasks: Task[];
};

export default function TaskList({ tasks }: Props) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task.id} text={task.text} />
      ))}
    </div>
  );
}