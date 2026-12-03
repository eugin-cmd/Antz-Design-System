import { forwardRef, useRef, useImperativeHandle, type InputHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type' | 'onSubmit'> {
  /** The accessible name; the placeholder is not a label. */
  label: string;
  value: string;
  onChange(value: string): void;
  onSubmit?(value: string): void;
  variant?: 'filled' | 'pill';
  /** A keyboard hint shown at the end, e.g. "/". */
  shortcut?: string;
  /** Pill only. */
  status?: 'valid' | 'invalid';
}

/** Finds records as people type. Spec draft: specs/components/search-field.md */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, value, onChange, onSubmit, variant = 'filled', shortcut, status, className, onKeyDown, ...rest }, ref) {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  return (
    <label className={cx('search', variant === 'pill' && 'search--pill', variant === 'pill' && status && `is-${status}`, className)}>
      <Icon name="search" />
      <input ref={inner} type="search" aria-label={label} value={value} aria-keyshortcuts={shortcut}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && onSubmit) onSubmit(value); onKeyDown?.(e); }} {...rest} />
      {value ? (
        <button type="button" className="icon-btn icon-btn--ghost icon-btn--sm" aria-label="Clear search"
          onClick={() => { onChange(''); inner.current?.focus(); }}>
          <Icon name="x" />
        </button>
      ) : shortcut ? <span className="kbd" aria-hidden="true">{shortcut}</span> : null}
    </label>
  );
});
