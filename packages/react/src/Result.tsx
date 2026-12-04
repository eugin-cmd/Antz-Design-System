import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

export type ResultFlag = 'normal' | 'high' | 'low';
export interface ResultProps extends Omit<HTMLAttributes<HTMLLIElement>, 'children'> {
  name: ReactNode;
  /** The reference range as shown: "6.5–8.5", "< 500 mg/L". */
  reference: ReactNode;
  value: ReactNode;
  unit?: string;
  flag: ResultFlag;
  /** Earlier results, oldest first, ending with this one: draws a small trend over the normal band. */
  trend?: { values: number[]; low: number; high: number };
}

const W = 56, H = 24;
function Trend({ values, low, high }: { values: number[]; low: number; high: number }) {
  const min = Math.min(low, ...values), max = Math.max(high, ...values), span = max - min || 1;
  const y = (v: number) => +(H - 2 - ((v - min) / span) * (H - 4)).toFixed(1);
  const x = (i: number) => +(2 + (i * (W - 4)) / Math.max(1, values.length - 1)).toFixed(1);
  return (
    <svg className="result__trend" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <rect className="result__band" x={0} y={y(high)} width={W} height={Math.max(1, y(low) - y(high))} />
      <polyline points={values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
      <circle cx={x(values.length - 1)} cy={y(values[values.length - 1])} r={2.5} />
    </svg>
  );
}

/** A measured value against its reference range. Out of range is said in words (High, Low), never colour alone. */
export function Result({ name, reference, value, unit, flag, trend, className, ...rest }: ResultProps) {
  const word = { normal: 'Normal', high: 'High', low: 'Low' }[flag];
  return (
    <li className={cx('result', `result--${flag}`, trend && 'result--trend', className)} {...rest}>
      <span className="result__name"><b>{name}</b><small>Ref {reference}</small></span>
      {trend && <Trend {...trend} />}
      <span className="result__value"><b>{value}</b><small>{unit ? `${unit} · ` : ''}<span className="result__flag">{word}</span></small></span>
    </li>
  );
}

/** A list of results. */
export function Results({ className, children, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx('results', className)} {...rest}>{children}</ul>;
}
