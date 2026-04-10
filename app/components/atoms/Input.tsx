type Props = {
  placeholder?: string;
  value?: string;
  onChange?: (e: any) => void;
};

export default function Input({ placeholder, value, onChange }: Props) {
  return <input placeholder={placeholder} value={value} onChange={onChange} />;
}