import ErrorMessage from "@/features/simulate/components/ErrorMessage";

interface InputWrapperProps {
  label: string;
  children: React.ReactNode;
  error?: string;
}

export default function InputWrapper({
  label,
  children,
  error,
}: InputWrapperProps) {
  return (
    <div className="flex flex-col w-full">
      <label
        htmlFor="name"
        className="block text-sm font-medium text-gray-600 mb-1"
      >
        {label}
      </label>
      {children}
      <ErrorMessage message={error} />
    </div>
  );
}
