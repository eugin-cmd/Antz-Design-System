import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  /** Selected state for filter chips (aria-pressed). Leave undefined for an action chip. */
  selected?: boolean;
  onSelectedChange?(selected: boolean): void;
  icon?: AntzIconName;
  variant?: 'filled' | 'outline';
  pill?: boolean;
  children: ReactNode;
}

/** Something people choose or remove: filters and inputs (RFC-005). */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected, onSelectedChange, icon, variant = 'filled', pill, type = 'button', className, onClick, children, ...rest }, ref) {
  return (
    <button ref={ref} type={type} aria-pressed={selected}
      className={cx('chip', variant === 'outline' && 'chip--outline', pill && 'chip--pill', className)}
      onClick={(e) => { onClick?.(e); if (selected !== undefined) onSelectedChange?.(!selected); }} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
});
