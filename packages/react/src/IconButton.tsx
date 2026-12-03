import { forwardRef, type ButtonHTMLAttributes, type CSSProperties } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export type IconButtonVariant = 'default' | 'ghost' | 'round' | 'solid' | 'tint' | 'line' | 'on-strong';
export type AntzHue = 'green' | 'teal' | 'sky' | 'navy' | 'amber' | 'coral' | 'violet';
export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  icon: AntzIconName;
  /** Required: the accessible name. */
  label: string;
  variant?: IconButtonVariant;
  size?: 'sm' | 'md';
  /** For tint and line: the hue of the icon and fill. */
  tone?: AntzHue;
  /** The "something new" dot. Put the news in the label too, e.g. "Notifications, 3 new". */
  dot?: boolean;
  /** For toggles: sets aria-pressed. */
  pressed?: boolean;
}

/** A compact action shown as an icon. Spec draft: specs/components/icon-button.md */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'default', size = 'md', tone, dot, pressed, type = 'button', className, style, ...rest }, ref) {
  const toned = tone && (variant === 'tint' || variant === 'line') ? ({ '--c': `var(--hue-${tone}-ink)`, ...style } as CSSProperties) : style;
  return (
    <button ref={ref} type={type} aria-label={label} aria-pressed={pressed}
      className={cx('icon-btn', variant !== 'default' && `icon-btn--${variant}`, size === 'sm' && 'icon-btn--sm', className)} style={toned} {...rest}>
      <Icon name={icon} />
      {dot && <span className="icon-btn__dot" aria-hidden="true" />}
    </button>
  );
});
