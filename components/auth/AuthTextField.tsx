type AuthTextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "password" | "tel";
  autoComplete?: string;
  placeholder?: string;
  error?: string;
};

export default function AuthTextField({
  id,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
  error,
}: AuthTextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-primary">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-full bg-neutral px-5 py-3 text-sm text-primary outline-none ring-1 ring-primary/10 placeholder:text-primary/40 focus:ring-secondary"
      />
      {error ? (
        <p id={errorId} className="px-2 text-sm text-secondary">
          {error}
        </p>
      ) : null}
    </div>
  );
}
