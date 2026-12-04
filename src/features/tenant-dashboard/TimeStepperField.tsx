import { useId } from "react";

export interface TimeStepperFieldProps {
  label: string;
  value: number;
  presets?: number[];
  min?: number;
  max?: number;
  onChange: (nextValue: number) => void;
}

export function TimeStepperField({
  label,
  value,
  presets = [3, 5, 10],
  min = 1,
  max = 60,
  onChange,
}: TimeStepperFieldProps) {
  const labelId = useId();

  function clamp(next: number) {
    return Math.min(max, Math.max(min, next));
  }

  return (
    <div className="qk-time-field" role="group" aria-labelledby={labelId}>
      <span id={labelId} className="qk-time-field__label">
        {label}
      </span>

      <div className="qk-time-field__row">
        <div className="qk-stepper">
          <button
            type="button"
            className="qk-stepper__btn"
            aria-label={`Kurangi ${label}`}
            disabled={value <= min}
            onClick={() => onChange(clamp(value - 1))}
          >
            −
          </button>
          <span className="qk-stepper__value" aria-live="polite">
            {value} menit
          </span>
          <button
            type="button"
            className="qk-stepper__btn"
            aria-label={`Tambah ${label}`}
            disabled={value >= max}
            onClick={() => onChange(clamp(value + 1))}
          >
            +
          </button>
        </div>

        <div className="qk-presets" aria-label={`Preset ${label}`}>
          {presets.map((preset) => {
            const isActive = value === preset;
            return (
              <button
                key={preset}
                type="button"
                className={`qk-preset-pill ${isActive ? "qk-preset-pill--active" : ""}`}
                aria-pressed={isActive}
                onClick={() => onChange(preset)}
              >
                {preset} mnt
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
