import type { TimelineEvent } from '../state/demo'
import { cx } from './ui'

const dot: Record<TimelineEvent['tone'], string> = {
  good: 'bg-ok',
  wait: 'bg-accent',
  bad: 'bg-danger',
  neutral: 'bg-line-strong',
}

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <ol className="relative flex flex-col gap-4 px-4 py-4 sm:px-5">
      {events.map((e, i) => (
        <li key={e.id} className={cx('relative grid grid-cols-[14px_1fr] gap-3', i === events.length - 1 && 'kk-fade-in')}>
          <span className="relative flex justify-center">
            <span className={cx('mt-1.5 size-2.5 rounded-full ring-4 ring-surface', dot[e.tone])} aria-hidden="true" />
            {i < events.length - 1 && <span className="absolute top-4 bottom-[-18px] w-px bg-line" aria-hidden="true" />}
          </span>
          <div className="min-w-0">
            <p className="tnum text-xs font-medium text-muted">{e.when}</p>
            <p className="text-sm text-ink">{e.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
