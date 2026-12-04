import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

/** RFC-006, RFC-007 and RFC-008: the fourteen workflow states shared by every module (received and not received are sample states; discrepancy and unverified are audit states). */
export type WorkflowState = 'draft' | 'submitted' | 'in-progress' | 'on-hold' | 'awaiting-review' | 'approved' | 'completed' | 'overdue' | 'rejected' | 'cancelled' | 'received' | 'not-received' | 'discrepancy' | 'unverified';
export const WORKFLOW_STATES: Record<WorkflowState, { label: string; icon: AntzIconName }> = {
  draft: { label: 'Draft', icon: 'pencil' },
  submitted: { label: 'Submitted', icon: 'send' },
  'in-progress': { label: 'In progress', icon: 'clock' },
  'on-hold': { label: 'On hold', icon: 'pause' },
  'awaiting-review': { label: 'Awaiting review', icon: 'eye' },
  approved: { label: 'Approved', icon: 'check' },
  completed: { label: 'Completed', icon: 'lock' },
  overdue: { label: 'Overdue', icon: 'alert' },
  rejected: { label: 'Rejected', icon: 'x' },
  cancelled: { label: 'Cancelled', icon: 'minus' },
  received: { label: 'Received', icon: 'package' },
  'not-received': { label: 'Not received', icon: 'truck' },
  discrepancy: { label: 'Discrepancy', icon: 'alert' },
  unverified: { label: 'Unverified', icon: 'help' },
};
export type StatusKind = 'neutral' | 'success' | 'caution' | 'warning' | 'danger' | 'info' | 'secondary' | 'tertiary' | 'highlight';

export interface StatusBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** A workflow state: picks the colours, the icon and (unless children are given) the word. */
  state?: WorkflowState;
  /** Without a state: the colour kind. */
  kind?: StatusKind;
  /** Show the state's icon instead of the dot (lists and tables). */
  icon?: boolean;
  variant?: 'pill' | 'overline' | 'glass';
  live?: boolean;
  dot?: boolean;
  size?: 'md' | 'lg';
  /** With a state: the filled badge (RFC-007), used for sample states so they read apart from test states. */
  solid?: boolean;
  /** The word. Optional with a state (the module's own word may replace it, e.g. "Dispensed" for completed). */
  children?: ReactNode;
}

/** Shows the state of a thing, always with a word. Spec draft: specs/components/status-badge.md */
export function StatusBadge({ state, kind = 'neutral', icon, variant = 'pill', live, dot = true, size = 'md', solid, className, children, ...rest }: StatusBadgeProps) {
  const s = state ? WORKFLOW_STATES[state] : undefined;
  const showIcon = !!(icon && s);
  return (
    <span className={cx('status', state ? `status--${state}` : kind !== 'neutral' && `status--${kind}`, showIcon && 'status--icon',
      variant !== 'pill' && `status--${variant}`, live && 'status--live', solid && state && 'status--solid', !dot && !showIcon && 'status--plain', size === 'lg' && 'status--lg', className)} {...rest}>
      {showIcon && <Icon name={s!.icon} />}
      {children ?? s?.label}
    </span>
  );
}
