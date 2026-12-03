import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export interface SegmentOption<T extends string> { value: T; label: string; icon?: AntzIconName; count?: number }
export interface SegmentedControlProps<T extends string> {
  /** The accessible name of the group. */
  label: string;
  options: SegmentOption<T>[];
  value: T;
  onChange(value: T): void;
  variant?: 'default' | 'pill' | 'xs' | 'line';
  fullWidth?: boolean;
  /** 'tabs' switches panels (arrow keys move between tabs); 'buttons' picks a value. */
  role?: 'tabs' | 'buttons';
  className?: string;
  /** For tabs: the id prefix of the panels each tab controls (panel id = `${panelIdPrefix}-${value}`). */
  panelIdPrefix?: string;
}

/** Switches between two to five views or values. Spec draft: specs/components/segmented-control.md */
export function SegmentedControl<T extends string>({ label, options, value, onChange, variant = 'default', fullWidth, role = 'tabs', className, panelIdPrefix }: SegmentedControlProps<T>): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const tabs = role === 'tabs';
  const move = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (!tabs) return;
    const n = options.length;
    const next = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    onChange(options[next].value);
    (ref.current?.querySelectorAll('button')[next] as HTMLButtonElement | undefined)?.focus();
  };
  return (
    <div ref={ref} role={tabs ? 'tablist' : 'group'} aria-label={label}
      className={cx('segmented', variant !== 'default' && `segmented--${variant}`, fullWidth && 'segmented--block', className)}>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button key={o.value} type="button" onClick={() => onChange(o.value)} onKeyDown={(e) => move(e, i)}
            {...(tabs ? { role: 'tab', 'aria-selected': on, tabIndex: on ? 0 : -1, 'aria-controls': panelIdPrefix ? `${panelIdPrefix}-${o.value}` : undefined } : { 'aria-pressed': on })}>
            {o.icon && <Icon name={o.icon} size="sm" />}
            <span>{o.label}</span>
            {o.count != null && <span className="count">{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
