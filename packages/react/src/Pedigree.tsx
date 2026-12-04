import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export type Parentage = 'confirmed' | 'probable' | 'unknown';
const REL: Record<Parentage, [AntzIconName, string]> = { confirmed: ['check', 'Confirmed'], probable: ['help', 'Probable'], unknown: ['help', 'Unknown'] };

export interface PedigreeNodeProps extends HTMLAttributes<HTMLElement> {
  name: string;
  aid: string;
  sex: 'M' | 'F';
  /** Captive, Zoo born, Rescue, Transfer, Exchange: one neutral tag. */
  origin?: string;
  date: string;
  image?: string;
  /** Parentage of this link, said in words with its icon. */
  parentage?: Parentage;
  /** "Sire", "Dam", "Brother", "Pair". */
  relation?: string;
  kind?: 'focus' | 'died' | 'restricted';
  /** Space-separated highlight keys this node belongs to. */
  keys?: string;
  onMenu?(): void;
}
/** One animal in a family tree, compact (DD-018). */
export function PedigreeNode({ name, aid, sex, origin, date, image, parentage, relation, kind, keys, onMenu, className, ...rest }: PedigreeNodeProps) {
  return (
    <article className={cx('ped-node', kind && `ped-node--${kind}`, className)} data-ped-keys={keys} {...rest}>
      {image ? <img src={image} alt="" /> : <span className="ped-node__avatar" aria-hidden="true" />}
      <span className="ped-node__tags"><span className={cx('sex-tag', sex === 'F' && 'sex-tag--f')} title="Sex">{sex}</span>{origin && <span className="status status--plain">{origin}</span>}{kind === 'died' && <span className="sex-tag sex-tag--mortality" title="Died">D</span>}</span>
      {onMenu && <button className="icon-btn icon-btn--ghost icon-btn--sm ped-node__menu" type="button" aria-label={`More for ${name}`} onClick={onMenu}><Icon name="more-v" /></button>}
      <span className="ped-node__name"><b>{name}</b><span>{aid}</span><span>{date}</span></span>
      {parentage && <span className={`ped-node__rel ped-node__rel--${parentage}`}><Icon name={REL[parentage][0]} />{relation ? `${relation} · ` : ''}{REL[parentage][1]}</span>}
    </article>
  );
}

/** An unknown parent: a dashed place to add one. */
export function PedigreePlaceholder({ role, note, onAdd }: { role: string; note: string; onAdd?(): void }) {
  return (
    <article className="ped-node ped-node--placeholder">
      <span className="ped-node__avatar" aria-hidden="true" /><span className="ped-node__tags"><b>{role}</b></span><span className="ped-node__name"><span>{note}</span></span>
      <button className="btn btn--text btn--sm" type="button" style={{ gridColumn: '1/-1', justifySelf: 'start' }} onClick={onAdd}><Icon name="plus" />Add {role.toLowerCase()}</button>
    </article>
  );
}

/** A stem between generations; dashed when the link is probable. */
export const PedigreeStem = ({ probable }: { probable?: boolean }) => <div className={cx('ped-stem', probable && 'ped-stem--probable')} aria-hidden="true" />;

export interface PedigreePillProps { label: string; inbred?: boolean; open?: boolean; onToggle?(): void }
/** "with Asha · 1 litter"; an inbred pairing is a caution with "Inbred F x%". */
export function PedigreePill({ label, inbred, open = true, onToggle }: PedigreePillProps) {
  return <button className={cx('ped-pill', inbred && 'ped-pill--inbred')} type="button" aria-expanded={open} onClick={onToggle}>{inbred && <Icon name="alert" />}{label}<Icon name={open ? 'chevron-up' : 'chevron-down'} /></button>;
}

/** Two animals joined at a junction. */
export function PedigreePair({ a, b }: { a: ReactNode; b: ReactNode }) {
  return <div className="ped-pair">{a}<span className="ped-pair__line" aria-hidden="true" />{b}</div>;
}

export interface LitterProps extends HTMLAttributes<HTMLDivElement> { date: string; inbred?: string; keys?: string; children: ReactNode }
/** Siblings under one head: "Litter · 24 Feb 2020 · 3". */
export function Litter({ date, inbred, keys, children, className, ...rest }: LitterProps) {
  const n = Array.isArray(children) ? children.length : 1;
  return (
    <div className={cx('ped-litter', className)} data-ped-keys={keys} {...rest}>
      <span className="ped-litter__head">Litter · {date} · {n}{inbred && <span className="status status--icon status--caution"><Icon name="alert" />Inbred F {inbred}</span>}</span>
      <div className="ped-row">{children}</div>
    </div>
  );
}

/** An animal drawn elsewhere in the tree. */
export function PedigreeRef({ name, relation, image, onClick }: { name: string; relation: string; image?: string; onClick?(): void }) {
  return <button className="ped-ref" type="button" onClick={onClick}>{image && <img src={image} alt="" />}<span><b>{name}</b>{relation}</span><Icon name="refresh" /></button>;
}

export interface KinshipProps { figures: { label: string; value: string; note: ReactNode }[] }
/** Inbreeding and kinship figures with how complete the pedigree is (DD-018). */
export function Kinship({ figures }: KinshipProps) {
  return <div className="kinship">{figures.map((f) => <div key={f.label}><span>{f.label}</span><b>{f.value}</b><span>{f.note}</span></div>)}</div>;
}

export interface PedigreeProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  /** Generations above the descendants, always shown. */
  top: ReactNode;
  /** Descendant generations, in order; the stepper shows the first n. */
  generations: ReactNode[];
  highlights?: { key: string; label: string }[];
}
/** A family tree with highlight, generation stepper and zoom (DD-018). */
export function Pedigree({ label, top, generations, highlights = [], className, ...rest }: PedigreeProps) {
  const [gens, setGens] = useState(generations.length);
  const [zoom, setZoom] = useState(1);
  const [hl, setHl] = useState<{ key: string; label: string } | null>(null);
  return (
    <div className={className} {...rest}>
      {highlights.length > 0 && <div className="toolbar" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
        {highlights.map((h) => <button key={h.key} className="chip" type="button" aria-pressed={hl?.key === h.key} onClick={() => setHl(h)}>{h.label}</button>)}
      </div>}
      {hl && <div className="ped-showing"><span>Showing: {hl.label}</span><button className="btn btn--text btn--sm" type="button" onClick={() => setHl(null)}><Icon name="x" />Clear</button></div>}
      <div className="ped" role="region" aria-label={label} tabIndex={0} data-highlight={hl?.key} style={{ ['--ped-zoom' as string]: zoom }}
        ref={(el) => { if (!el) return; el.querySelectorAll('[data-ped-keys]').forEach((n) => n.classList.toggle('is-highlight', !!hl && (' ' + n.getAttribute('data-ped-keys') + ' ').includes(' ' + hl.key + ' '))); }}>
        <div className="ped__stage">{top}{generations.slice(0, gens).map((g, i) => <div key={i} className="ped-gen" data-gen={i + 1}>{g}</div>)}</div>
      </div>
      <div className="ped-dock">
        <span className="dock"><span className="t-small">Descendants</span><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label="Fewer generations" onClick={() => setGens(Math.max(0, gens - 1))}><Icon name="minus" /></button><output>{gens}</output><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label="More generations" onClick={() => setGens(Math.min(generations.length, gens + 1))}><Icon name="plus" /></button></span>
        <span className="dock"><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label="Reset zoom" onClick={() => setZoom(1)}><Icon name="maximize" /></button><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label="Zoom out" onClick={() => setZoom(Math.max(0.5, +(zoom - 0.1).toFixed(2)))}><Icon name="minus" /></button><output>{Math.round(zoom * 100)}%</output><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label="Zoom in" onClick={() => setZoom(Math.min(1.5, +(zoom + 0.1).toFixed(2)))}><Icon name="plus" /></button></span>
      </div>
    </div>
  );
}
