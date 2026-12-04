import { useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export interface SwipeAction { label: string; icon: AntzIconName; kind: 'change' | 'delete' | 'match' | 'mismatch'; onClick(): void }
export interface SwipeRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Shown by swiping left (at the end). */
  actions: SwipeAction[];
  /** Shown by swiping right (at the start). */
  startActions?: SwipeAction[];
  /** The row. Put the same actions in its menu too: swiping is a shortcut, never the only way. */
  children: ReactNode;
}

/** Swipe a row sideways to show its actions. */
export function SwipeRow({ actions, startActions = [], className, style, children, ...rest }: SwipeRowProps) {
  const [x, setX] = useState(0); const [dragging, setDragging] = useState(false);
  const acts = useRef<HTMLDivElement>(null); const sacts = useRef<HTMLDivElement>(null); const start = useRef<{ x0: number; from: number } | null>(null);
  const w = () => acts.current?.offsetWidth ?? 0; const sw = () => sacts.current?.offsetWidth ?? 0;
  return (
    <div className={cx('swipe', x !== 0 && 'is-open', dragging && 'is-dragging', className)} style={{ ...style, '--swipe-x': `${x}px` } as CSSProperties} {...rest}>
      {startActions.length > 0 && <div className="swipe__actions swipe__actions--start" ref={sacts}>{startActions.map((a) => <button key={a.label} type="button" className={`swipe__${a.kind}`} onClick={() => { setX(0); a.onClick(); }}><Icon name={a.icon} />{a.label}</button>)}</div>}
      <div className="swipe__actions" ref={acts}>{actions.map((a) => <button key={a.label} type="button" className={`swipe__${a.kind}`} onClick={() => { setX(0); a.onClick(); }}><Icon name={a.icon} />{a.label}</button>)}</div>
      <div className="swipe__row"
        onPointerDown={(e) => { if ((e.target as HTMLElement).closest('button, a, input')) return; start.current = { x0: e.clientX, from: x }; e.currentTarget.setPointerCapture?.(e.pointerId); }}
        onPointerMove={(e) => { if (!start.current) return; const dx = e.clientX - start.current.x0; if (Math.abs(dx) > 4) setDragging(true); setX(Math.min(sw(), Math.max(-w(), start.current.from + dx))); }}
        onPointerUp={() => { if (!start.current) return; start.current = null; setDragging(false); setX((v) => (v < -w() / 2 && w() ? -w() : v > sw() / 2 && sw() ? sw() : 0)); }}>
        {children}
      </div>
    </div>
  );
}
