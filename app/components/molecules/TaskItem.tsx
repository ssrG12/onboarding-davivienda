type Props = {
  text: string;
};

export default function TaskItem({ text }: Props) {
  return <div>{text}</div>;
}