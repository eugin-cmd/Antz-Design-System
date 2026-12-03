import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

/** Core variants from specs/components/button.md (the product API). Extended and under-review classes stay CSS-only. */
export type ButtonVariant = 'neutral' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'text' | 'tertiary' | 'danger';
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  pill?: boolean;
  /** Leading icon. The label is still required. */
  icon?: AntzIconName;
  /** Keeps the width, shows a spinner in the label colour and sets aria-busy. */
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

/** Starts an action. One primary per surface (ANTZ-COL-05). Spec: specs/components/button.md */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'neutral', size = 'md', pill, icon, loading, fullWidth, disabled, type = 'button', className, children, ...rest }, ref) {
  return (
    <button ref={ref} type={type} disabled={disabled} aria-busy={loading || undefined}
      className={cx('btn', variant !== 'neutral' && `btn--${variant}`, size !== 'md' && `btn--${size}`, pill && 'btn--pill', fullWidth && 'btn--block', loading && 'is-loading', className)}
      {...rest}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
});
