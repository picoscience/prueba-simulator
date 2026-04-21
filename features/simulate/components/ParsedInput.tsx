import { formatCOP, parseCOP } from "../utils/formaters";

interface ParsedInputProps {
  value: number;
  onChange: (value?: number) => void;
}

export default function ParsedInput({ value, onChange }: ParsedInputProps) {
  return (
    <div className="relative">
      <div className="absolute flex items-center justify-center font-semibold text-sm w-10 bg-gray-200 h-full rounded-lg text-center py-auto rounded-tr-none rounded-br-none">
        COP
      </div>
      <input
        type="text"
        value={formatCOP(value)}
        onChange={(e) => {
          const raw = parseCOP(e.target.value);
          onChange(raw);
        }}
        className="pl-11 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
    </div>
  );
}
