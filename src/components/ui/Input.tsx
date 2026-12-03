import { useId, type InputHTMLAttributes } from "react";
import "./ui.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export function Input({
  label,
  hint,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="qk-field">
      <label className="qk-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className={["qk-field__input", className].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      />
      {hint ? (
        <p id={hintId} className="qk-field__hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="qk-field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
