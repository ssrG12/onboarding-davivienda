type Props = {
  text: string;
  onDelete?: () => void;
};

export default function TaskItem({ text, onDelete }: Props) {
  return (
    <div>
      <span>{text}</span>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}