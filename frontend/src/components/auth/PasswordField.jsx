import { useId, useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

export default function PasswordField({
  label,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  error,
  hint,
  disabled = false,
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const describedBy =
    [
      hint ? hintId : "",
      error ? errorId : "",
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        <LockKeyhole
          aria-hidden="true"
          size={19}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
        />

        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          required
          spellCheck={false}
          autoCapitalize="none"
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`
            w-full rounded-xl border bg-white py-3.5 pl-12 pr-14
            text-sm text-slate-900 outline-none transition
            placeholder:text-slate-400 focus:ring-4
            disabled:cursor-not-allowed disabled:bg-slate-100
            ${
              error
                ? "border-red-500 focus:ring-red-100"
                : "border-slate-300 focus:border-primary focus:ring-indigo-100"
            }
          `}
        />

        <button
          type="button"
          disabled={disabled}
          onClick={() => setVisible((previous) => !previous)}
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-controls={id}
          className="
            absolute top-1/2 right-2 -translate-y-1/2
            rounded-lg p-2.5 text-slate-500
            transition hover:bg-slate-100 hover:text-primary
            focus-visible:outline-2 focus-visible:outline-primary
            disabled:opacity-50
          "
        >
          {visible ? (
            <EyeOff size={19} aria-hidden="true" />
          ) : (
            <Eye size={19} aria-hidden="true" />
          )}
        </button>
      </div>

      {hint && (
        <p id={hintId} className="text-xs text-slate-500">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}