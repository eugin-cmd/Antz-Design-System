import type { HTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface TaxonLevel { rank: string; common: string; latin: string }
/** Class down to Species, root first; each rank with its common and Latin name (DD-020). */
export function TaxonLadder({ levels, className, ...rest }: HTMLAttributes<HTMLOListElement> & { levels: TaxonLevel[] }) {
  return (
    <ol className={cx('taxon-ladder', className)} aria-label="Taxonomy" {...rest}>
      {levels.map((l) => <li key={l.rank}><span className="taxon-ladder__rank">{l.rank}</span><span><b>{l.common}</b><i>{l.latin}</i></span></li>)}
    </ol>
  );
}

/** The ranks above a species in one line (Latin names). */
export function TaxonPath({ names, className, ...rest }: HTMLAttributes<HTMLSpanElement> & { names: string[] }) {
  return <span className={cx('taxon-path', className)} aria-label="Taxonomy" {...rest}>{names.map((n) => <span key={n}>{n}</span>)}</span>;
}

export type IucnCode = 'lc' | 'nt' | 'vu' | 'en' | 'cr' | 'ew' | 'ex' | 'dd' | 'ne' | 'na';
export const IUCN: Record<IucnCode, [string, string]> = {
  lc: ['Least concern', 'Widespread and abundant; does not qualify for a higher risk category.'],
  nt: ['Near threatened', 'Close to qualifying for a threatened category, or likely to soon.'],
  vu: ['Vulnerable', 'Faces a high risk of extinction in the wild.'],
  en: ['Endangered', 'Faces a very high risk of extinction in the wild.'],
  cr: ['Critically endangered', 'Faces an extremely high risk of extinction in the wild.'],
  ew: ['Extinct in the wild', 'Survives only in care or as a naturalised population.'],
  ex: ['Extinct', 'No reasonable doubt that the last individual has died.'],
  dd: ['Data deficient', 'Too little information to assess the risk.'],
  ne: ['Not evaluated', 'Not yet assessed against the criteria.'],
  na: ['Not applicable', 'Not eligible for assessment at this level.'],
};
/** IUCN status: the code in a disc and its name, never either alone (DD-020). */
export function IucnStatus({ code }: { code: IucnCode }) {
  return <span className={`iucn iucn--${code}`}><b>{code.toUpperCase()}</b>{IUCN[code][0]}</span>;
}

export interface IucnPickerProps { value: IucnCode; onChange(code: IucnCode): void; name?: string }
/** Pick an IUCN status; each option shows its meaning. */
export function IucnPicker({ value, onChange, name = 'iucn' }: IucnPickerProps) {
  return (
    <div className="iucn-list" role="radiogroup" aria-label="IUCN status">
      {(Object.keys(IUCN) as IucnCode[]).map((c) => (
        <label key={c} className="iucn-option">
          <input type="radio" name={name} checked={c === value} onChange={() => onChange(c)} />
          <IucnStatus code={c} /><small>{IUCN[c][1]}</small>
        </label>
      ))}
    </div>
  );
}

export interface AddSelectProps extends HTMLAttributes<HTMLDivElement> {
  /** "2 breeds" */
  title: string;
  addLabel: string;
  items: { name: string; sub?: string }[];
  /** How many to show before "+N more". */
  show?: number;
  onAdd?(): void;
  onRemove?(name: string): void;
  onMore?(): void;
}
/** A counted list of chosen items with add, remove and "+N more" (DD-020). */
export function AddSelect({ title, addLabel, items, show = 3, onAdd, onRemove, onMore, className, ...rest }: AddSelectProps) {
  const shown = items.slice(0, show), more = items.length - shown.length;
  return (
    <div className={cx('add-select', className)} {...rest}>
      <div className="add-select__head"><span>{title}</span><button className="icon-btn icon-btn--ghost" type="button" aria-label={addLabel} onClick={onAdd}><Icon name="plus" /></button></div>
      <ul className="add-select__items">
        {shown.map((i) => <li key={i.name}><span>{i.name}{i.sub && <small>{i.sub}</small>}</span><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Remove ${i.name}`} onClick={() => onRemove?.(i.name)}><Icon name="x" /></button></li>)}
        {more > 0 && <li className="add-select__more"><button className="btn btn--text btn--sm" type="button" onClick={onMore}>+{more} more</button></li>}
      </ul>
    </div>
  );
}

export interface ParentPairProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** One field per parent; two or more. */
  parents: ReactNode[];
  max?: number;
  onAdd?(): void;
  onRemove?(index: number): void;
}
/** A hybrid's parents joined by ×: two by default, up to four (DD-020). */
export function ParentPair({ parents, max = 4, onAdd, onRemove, className, ...rest }: ParentPairProps) {
  return (
    <div className={cx('parent-pair', className)} {...rest}>
      {parents.map((p, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {i > 0 && <span className="parent-pair__x" aria-hidden="true">×</span>}
          <div className="parent-pair__row">{p}{i > 1 && <button className="icon-btn icon-btn--ghost" type="button" aria-label={`Remove parent ${i + 1}`} onClick={() => onRemove?.(i)}><Icon name="x" /></button>}</div>
        </span>
      ))}
      {parents.length < max && <button className="btn btn--text btn--sm" type="button" onClick={onAdd}><Icon name="plus" />Add another parent</button>}
    </div>
  );
}
