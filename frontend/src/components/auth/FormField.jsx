import { useId } from "react";

export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  error,
  icon: Icon,
  disabled = false,
  required = true,
  maxLength,
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-heading"
      >
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            size={19}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
          />
        )}

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`
            w-full rounded-xl border bg-surface py-3.5 pr-4
            text-sm text-heading outline-none transition
            placeholder:text-muted
            focus:ring-4 disabled:cursor-not-allowed
            disabled:bg-background disabled:opacity-70
            ${Icon ? "pl-12" : "pl-4"}
            ${
              error
                ? "border-red-500 focus:ring-red-100"
                : "border-line focus:border-primary focus:ring-accent/50"
            }
          `}
        />
      </div>

      {error && (
        <p
          id={errorId}
          className="text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}