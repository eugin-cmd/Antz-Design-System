import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  label: string;
  /** Shown in the label, e.g. "kg" gives "Weight (kg)". */
  unit?: string;
  hint?: ReactNode;
  /** An error written as a fix ("Enter a weight in kg"); sets aria-invalid. */
  error?: string;
  status?: 'success' | 'warning';
  /** Shows "optional" after the label. Required fields use the native required prop (adds the mark). */
  optional?: boolean;
  size?: 'md' | 'lg';
  variant?: 'outlined' | 'filled';
  /** Leading icon inside the field. */
  icon?: AntzIconName;
  /** An icon button at the end of the field (e.g. scan). */
  endAction?: { icon: AntzIconName; label: string; onClick(): void };
  onChange?(value: string): void;
}

/** Enters a single value. Spec draft: specs/components/text-field.md */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, unit, hint, error, status, optional, size = 'md', variant = 'outlined', icon, endAction, required, id, className, onChange, ...rest }, ref) {
  const auto = useId();
  const inputId = id || `f${auto}`;
  const hintId = hint && !error ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const input = (
    <input ref={ref} id={inputId} required={required} aria-invalid={error ? true : undefined}
      aria-describedby={cx(errorId, hintId) || undefined}
      className={cx('input', variant === 'filled' && 'input--filled', size === 'lg' && 'input--lg', !error && status && `input--${status}`)}
      onChange={onChange ? (e) => onChange(e.target.value) : undefined} {...rest} />
  );
  return (
    <div className={cx('field', className)}>
      <label className="field__label" htmlFor={inputId}>
        {label}{unit ? ` (${unit})` : ''}
        {required && <span className="req" aria-hidden="true">*</span>}
        {optional && !required && <span className="opt">optional</span>}
      </label>
      {icon || endAction ? (
        <div className="input-group">
          {icon && <Icon name={icon} />}
          {input}
          {endAction && (
            <button type="button" className="icon-btn input-group__end" aria-label={endAction.label} onClick={endAction.onClick}>
              <Icon name={endAction.icon} />
            </button>
          )}
        </div>
      ) : input}
      {error ? (
        <span className="field__error" id={errorId}><Icon name="alert" />{error}</span>
      ) : hint ? (
        <span className={cx('field__hint', status && `field__hint--${status}`)} id={hintId}>{hint}</span>
      ) : null}
    </div>
  );
});
