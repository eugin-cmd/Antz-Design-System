import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

/** An amount with its unit, as one field (weight, wastage, dose). */
export function MeasureField({ label, value, onChange, unit, units, onUnitChange, id, className }: {
  label: string; value: string; onChange(v: string): void; unit: string; units: string[]; onUnitChange?(u: string): void; id?: string; className?: string;
}) {
  return (
    <div className={cx('measure', className)}>
      <input className="input" id={id} type="number" inputMode="decimal" value={value} aria-label={label} onChange={(e) => onChange(e.target.value)} />
      <div className="select-wrap"><select className="select" aria-label={`${label}, unit`} value={unit} onChange={(e) => onUnitChange?.(e.target.value)}>{units.map((u) => <option key={u}>{u}</option>)}</select></div>
    </div>
  );
}

/** A rate: an amount and unit, per a unit (10 ml per kg). */
export function RateField({ amount, onAmountChange, unit, units = ['ml', 'mg', 'tablet'], onUnitChange, per, perUnits = ['kg', 'animal', 'dose'], onPerChange, label = 'Dose amount' }: {
  amount: string; onAmountChange(v: string): void; unit: string; units?: string[]; onUnitChange?(u: string): void; per: string; perUnits?: string[]; onPerChange?(u: string): void; label?: string;
}) {
  return (
    <div className="rate-field">
      <MeasureField label={label} value={amount} onChange={onAmountChange} unit={unit} units={units} onUnitChange={onUnitChange} />
      <span className="rate-field__per">per</span>
      <div className="select-wrap"><select className="select" aria-label="Per" value={per} onChange={(e) => onPerChange?.(e.target.value)}>{perUnits.map((u) => <option key={u}>{u}</option>)}</select></div>
    </div>
  );
}

/** How much per unit, shown the same way everywhere ("10 ml / kg"); a changed rate shows the old one struck through. */
export function DoseRate({ rate, previous, className }: { rate: string; previous?: string; className?: string }) {
  return <span className={cx('dose-rate', className)}><Icon name="medicine" />{previous && <del>{previous}</del>}{rate}</span>;
}

/** What is available at each store; none in stock shows in danger text. */
export function Stock({ items, className }: { items: { store: string; count: number }[]; className?: string }) {
  return <ul className={cx('stock', className)} aria-label="Stock">{items.map((s) => <li key={s.store} className={cx('stock__item', s.count === 0 && 'stock__item--out')}><span>{s.store}</span><b>{s.count.toLocaleString('en-IN')}</b></li>)}</ul>;
}

export type FromNowUnit = 'days' | 'weeks' | 'months';
/** The date n days, weeks or months after base. */
export function addFromNow(base: Date, n: number, unit: FromNowUnit): Date {
  const d = new Date(base);
  if (unit === 'months') d.setMonth(d.getMonth() + n); else d.setDate(d.getDate() + n * (unit === 'weeks' ? 7 : 1));
  return d;
}
/** A number and Days, Weeks or Months, and the date it works out to. */
export function FromNowField({ label = 'Follow-up in', resultLabel = 'Next follow-up', base, value, unit, onChange }: {
  label?: string; resultLabel?: string; base: Date; value: number; unit: FromNowUnit; onChange(value: number, unit: FromNowUnit): void;
}) {
  const id = useId();
  const date = value > 0 ? addFromNow(base, value, unit).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Pick a number';
  return (
    <div className="from-now">
      <span className="field__label" id={id}>{label}</span>
      <div className="from-now__row">
        <input className="input" type="number" min={1} value={value || ''} aria-labelledby={id} onChange={(e) => onChange(parseInt(e.target.value, 10) || 0, unit)} />
        <div className="segmented" role="group" aria-label="Unit">{(['days', 'weeks', 'months'] as FromNowUnit[]).map((u) => <button key={u} type="button" aria-pressed={u === unit} onClick={() => onChange(value, u)}>{u[0].toUpperCase() + u.slice(1)}</button>)}</div>
      </div>
      <div className="from-now__result"><Icon name="calendar" /><span>{resultLabel}</span><output aria-live="polite" style={{ marginInlineStart: 'auto' }}>{date}</output></div>
    </div>
  );
}

export type TreatmentState = 'upcoming' | 'due' | 'overdue' | 'given' | 'skipped' | 'stopped';
const MARK: Record<TreatmentState, AntzIconName> = { upcoming: 'calendar', due: 'clock', overdue: 'alert', given: 'check', skipped: 'pause', stopped: 'minus' };
const WHEN: Record<TreatmentState, AntzIconName> = { upcoming: 'calendar', due: 'calendar', overdue: 'calendar', given: 'check', skipped: 'pause', stopped: 'minus' };
export interface TreatmentCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onSelect'> {
  state: TreatmentState;
  animal: { id: string; species: string; detail?: string; image: string };
  caseId: string;
  /** "Due 22 Dec 2026", "Given on 4 Dec 2026" */
  when: string;
  weight: string;
  dose: string;
  /** For picking several (due treatments). */
  selected?: boolean;
  onSelect?(selected: boolean): void;
  onAddWeight?(): void;
  /** The record of a given, skipped or stopped treatment. */
  record?: ReactNode;
  /** Follow-ups: Cancel follow-up and Reschedule. */
  actions?: ReactNode;
}
/** One animal's treatment or follow-up: upcoming, due, overdue, given, skipped or stopped (DD-015). */
export function TreatmentCard({ state, animal, caseId, when, weight, dose, selected, onSelect, onAddWeight, record, actions, className, ...rest }: TreatmentCardProps) {
  return (
    <article className={cx('treatment', `treatment--${state}`, className)} {...rest}>
      <div className="treatment__head">
        <span className="treatment__media"><img src={animal.image} alt="" /><span className="treatment__mark"><Icon name={MARK[state]} /></span></span>
        <span className="treatment__animal"><b>{animal.id}</b><span>{animal.species}</span>{animal.detail && <span>{animal.detail}</span>}</span>
        {onSelect ? <label className="check"><input type="checkbox" checked={!!selected} aria-label={`Pick ${animal.id}`} onChange={(e) => onSelect(e.target.checked)} /></label> : <span />}
      </div>
      <div className="treatment__strip">
        <span className="treatment__case"><span>Case {caseId}</span></span>
        <p className="treatment__when"><Icon name={WHEN[state]} />{when}</p>
        <div className="treatment__foot">
          <span className="treatment__weight">Latest weight <b>{weight}</b>{onAddWeight && (state === 'due' || state === 'overdue') && <button type="button" className="icon-btn icon-btn--ghost icon-btn--sm" aria-label={`Add weight for ${animal.id}`} onClick={onAddWeight}><Icon name="plus" /></button>}</span>
          <span>Dose <b>{dose}</b></span>
        </div>
      </div>
      {record && <details className="treatment__record"><summary>Record <Icon name="chevron-down" /></summary><div>{record}</div></details>}
      {actions && <div className="treatment__actions">{actions}</div>}
    </article>
  );
}

export interface DoseCalcProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'> {
  animal: { id: string; species: string; image: string };
  weight: string;
  onWeightChange(v: string): void;
  unit?: string;
  /** Each medicine and its rate per kg. */
  medicines: { name: string; rate: number; unit?: string }[];
}
/** Weight in, the dose of each medicine out; a missing weight is said in words (DD-015). */
export function DoseCalc({ animal, weight, onWeightChange, unit = 'kg', medicines, className, ...rest }: DoseCalcProps) {
  const id = useId(); const w = parseFloat(weight) || 0;
  return (
    <article className={cx('dose-calc', w <= 0 && 'is-missing', className)} {...rest}>
      <div className="treatment__head"><span className="treatment__media"><img src={animal.image} alt="" /></span><span className="treatment__animal"><b>{animal.id}</b><span>{animal.species}</span></span><span /></div>
      <p className="dose-calc__missing" hidden={w > 0}><Icon name="alert" />Add this animal's weight</p>
      <div className="field"><label className="field__label" htmlFor={id}>Weight</label><MeasureField id={id} label={`${animal.id} weight`} value={weight} onChange={onWeightChange} unit={unit} units={['kg', 'g']} /></div>
      <ul className="dose-calc__doses" aria-label="Calculated doses">{medicines.map((m) => (
        <li key={m.name} className="dose-calc__dose"><span>{m.name}</span><output><span data-value="">{w > 0 ? `${(Math.round(w * m.rate * 10) / 10).toLocaleString('en-IN')} ${m.unit ?? 'ml'}` : '—'}</span><small>{m.rate} {m.unit ?? 'ml'} / kg</small></output></li>))}</ul>
    </article>
  );
}
