import { Icon } from './Icon';
import { cx } from './cx';

export interface DeviceCardProps { name: string; kind: string; id: string; place?: string; sensors: number; seen: string; online: boolean; offlineFor?: string; battery?: number; signal?: number; href?: string }
/** A device: connection in words, mapping as its own tag, battery and signal as icon and number (DD-028). */
export function DeviceCard({ name, kind, id, place, sensors, seen, online, offlineFor, battery, signal, href = '#' }: DeviceCardProps) {
  return (
    <a className={cx('iot-device', !online && 'iot-device--offline')} href={href}>
      <span className="tile-icon"><Icon name="monitor" /></span>
      <span className="iot-device__name"><b>{name}</b>{kind} · {id}</span>
      <Icon name="chevron-right" />
      <span className="iot-device__tags">
        {online ? <span className="status status--completed status--live">Online</span> : <span className="status status--icon status--overdue"><Icon name="alert" />Offline · {offlineFor}</span>}
        {!place && <span className="status status--unverified">Not mapped</span>}
        <span>{place ?? 'No place yet'}</span><span>{sensors} sensors · {seen}</span>
        {battery !== undefined && <span className="iot-device__meter" aria-label={`Battery ${battery}%`}><Icon name="zap" />{battery}%</span>}
        {signal !== undefined && <span className="iot-device__meter" aria-label={`Signal ${signal} of 4`}><Icon name="bar-chart" />{signal}/4</span>}
      </span>
    </a>
  );
}

export type ThresholdState = 'ok' | 'low' | 'high' | 'none' | 'needs';
export interface ThresholdAssessmentProps { name: string; place: string; safe: string; value?: string; unit?: string; state: ThresholdState; sentence: string; device?: string; since?: string; onAssign?(): void }
const FLAG: Record<'ok' | 'low' | 'high', string> = { ok: 'In range', low: 'Below range', high: 'Above range' };
/** A value against its safe range, with a sentence that agrees with the badge (DD-028). */
export function ThresholdAssessment({ name, place, safe, value = '—', unit, state, sentence, device, since, onAssign }: ThresholdAssessmentProps) {
  const cls = state === 'ok' ? 'result--normal' : state === 'low' ? 'result--low' : state === 'high' ? 'result--high' : '';
  const badge = state === 'none' ? <span className="status status--cancelled status--ended">No readings since {since}</span> : state === 'needs' ? <span className="status status--on-hold">Needs a device</span> : <span className="result__flag">{FLAG[state]}</span>;
  return (
    <article className={cx('result', 'result--assessment', cls)}>
      <span className="result__name"><b>{name}</b><small>{place} · safe {safe}</small></span>
      <span className="result__value"><b>{value}</b><small>{unit ? `${unit} · ` : ''}{badge}</small></span>
      <p className="result__sentence">{sentence}</p>
      {device ? <span className="result__device"><Icon name="monitor" />{device}</span> : <button className="btn btn--text btn--sm" type="button" style={{ gridColumn: '1/-1', justifySelf: 'start' }} onClick={onAssign}>Assign a device</button>}
    </article>
  );
}

/** Two counts in one bar, said in words beneath (DD-028). */
export function SplitBar({ label, online, offline }: { label: string; online: number; offline: number }) {
  const t = online + offline || 1;
  return (
    <div className="split-bar"><span><b>{label}</b></span>
      <span className="split-bar__bar" aria-hidden="true"><i style={{ ['--share' as string]: `${Math.round((online / t) * 100)}%` }} /><i style={{ ['--share' as string]: `${Math.round((offline / t) * 100)}%` }} /></span>
      <span>{online} online · {offline} offline</span>
    </div>
  );
}
