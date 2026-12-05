import { Icon } from '../components/Icon'
import { OperatingPlan } from '../components/OperatingPlan'
import { Timeline } from '../components/Timeline'
import { useToast } from '../components/Toast'
import { Avatar, Badge, Button, Card, CardHeader, LinkButton, Metric, Note, PageHeader, cx } from '../components/ui'
import {
  CREW,
  DECLINED_WORKER,
  DROPOUT_WORKER_ID,
  JAMAL_CREW,
  REPLACEMENT,
  SAMPLE_REQUEST,
  STANDBY_CHECK,
  TRADE_BN,
  type Trade,
  type Worker,
} from '../data/sample'
import { addDays, fmtDate, fmtTime, taka } from '../lib/format'
import { href } from '../lib/router'
import { useDemo, type DemoState } from '../state/demo'

const R = SAMPLE_REQUEST

function statusOf(w: Worker, s: DemoState) {
  if (w.id === REPLACEMENT.id)
    return (
      <Badge tone="good" icon="swap">
        Replacement found
      </Badge>
    )
  if (w.id === DROPOUT_WORKER_ID && s.dropout !== 'none')
    return (
      <Badge tone="bad" icon="x">
        Can't attend today
      </Badge>
    )
  const o = s.offers[w.id]
  if (o === 'agreed') return <Badge tone="good">Agreed</Badge>
  if (o === 'declined')
    return (
      <Badge tone="bad" icon="x">
        Declined
      </Badge>
    )
  return <Badge tone="wait">Waiting for response</Badge>
}

function CrewTag({ w }: { w: Worker }) {
  if (w.id === REPLACEMENT.id)
    return <span className="rounded bg-info-soft px-1.5 py-0.5 text-[11px] font-semibold text-info-ink">Standby · external</span>
  if (w.crew)
    return (
      <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[11px] font-semibold text-brand-strong">
        {w.crew}
        {w.isLeader ? ' · leader' : ''}
      </span>
    )
  return (
    <span className="rounded border border-line-strong px-1.5 py-0.5 text-[11px] font-semibold text-muted">External · completes the crew</span>
  )
}

function WorkerRow({ w, s, muted }: { w: Worker; s: DemoState; muted?: boolean }) {
  return (
    <li
      className={cx(
        'grid gap-x-4 gap-y-2 px-4 py-3.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:px-5',
        muted && 'bg-bg/60',
        w.id === REPLACEMENT.id && 'kk-fade-in bg-info-soft/40',
      )}
    >
      <div className="flex min-w-0 gap-3">
        <Avatar name={w.name} tone={w.id === REPLACEMENT.id ? 'info' : w.crew ? 'brand' : 'neutral'} />
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className={cx('font-semibold', muted && 'text-muted line-through decoration-1')}>{w.name}</span>
            <CrewTag w={w} />
          </p>
          <p className="tnum mt-0.5 text-xs text-muted">
            {w.trade} · lives in {w.homeArea} · {taka(R.skills.find((x) => x.trade === w.trade)?.wage ?? 0)}/day
          </p>
          <p className={cx('mt-1.5 flex items-start gap-1.5 text-sm', w.fairness ? 'text-brand-strong' : 'text-ink/80')}>
            <Icon name={w.fairness ? 'shield' : 'info'} size={14} className="mt-[3px] shrink-0 opacity-70" />
            <span>
              <span className="sr-only">Why selected: </span>
              {w.reason}
              {w.fairness && <span className="ml-1 text-xs font-semibold">(fair-share rule)</span>}
            </span>
          </p>
          {muted && (
            <p className="mt-1 text-xs text-muted">Pressed 2 on the morning check. Recorded as “worker cancelled”, not as a rating.</p>
          )}
        </div>
      </div>
      <div className="pl-12 sm:pl-0 sm:text-right">{statusOf(w, s)}</div>
    </li>
  )
}

export function CrewResult() {
  const { state: s, dispatch } = useDemo()
  const toast = useToast()

  const endDate = addDays(R.startDate, R.days - 1)
  const active = CREW.filter((w) => !(w.id === DROPOUT_WORKER_ID && s.dropout !== 'none'))
  const roster = s.dropout === 'filled' ? [...active, REPLACEMENT] : active
  const agreed = roster.filter((w) => w.id === REPLACEMENT.id || s.offers[w.id] === 'agreed').length
  const waiting = roster.filter((w) => w.id !== REPLACEMENT.id && s.offers[w.id] === 'waiting').length
  const open = 7 - agreed - waiting
  const daily = R.skills.reduce((a, k) => a + k.count * k.wage, 0)
  const requestChanged = JSON.stringify(s.request) !== JSON.stringify(R)

  const dropOut = () => {
    dispatch({ type: 'dropout' })
    toast('Babul Sheikh pressed 2 on the morning check.', 'bad')
  }
  const findReplacement = () => {
    dispatch({ type: 'searchReplacement' })
  }

  if (!s.crewBuilt) {
    return (
      <>
        <PageHeader eyebrow="Contractor" title="Crew result" sub="Build the crew from the request first." />
        <Card className="flex flex-col items-start gap-3 p-6">
          <p className="text-sm text-muted">No crew has been built yet.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" icon="users" onClick={() => dispatch({ type: 'buildCrew' })}>
              Build crew for the Pallabi request
            </Button>
            <LinkButton href={href('request')}>Review the request</LinkButton>
          </div>
        </Card>
        <OperatingPlan areaId="crew" />
        <OperatingPlan areaId="site" />
      </>
    )
  }

  const action =
    s.dropout === 'none' ? (
      <Button variant="danger" icon="alert" onClick={dropOut}>
        Simulate drop-out
      </Button>
    ) : null

  return (
    <>
      <PageHeader
        eyebrow="Contractor · Pallabi site"
        title="Crew result"
        sub="Who has personally agreed, who is still deciding, and why each worker was picked."
        actions={
          <>
            <LinkButton href={href('phone', 'B')} icon="phone">
              Worker phone
            </LinkButton>
            {action}
          </>
        }
      />

      {requestChanged && (
        <div className="mb-4">
          <Note tone="warn">You edited the request. The crew below is for the original Pallabi request.</Note>
        </div>
      )}

      <Card className="mb-5">
        <div className="grid gap-4 px-4 py-4 sm:grid-cols-2 sm:px-5 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
          <div className="flex gap-2.5">
            <Icon name="pin" className="mt-0.5 shrink-0 text-brand" />
            <div>
              <p className="text-xs text-muted">Site</p>
              <p className="font-semibold">{R.landmark}</p>
              <p className="text-xs text-muted">{R.area}, Dhaka</p>
            </div>
          </div>
          <div className="flex gap-2.5">
            <Icon name="calendar" className="mt-0.5 shrink-0 text-brand" />
            <div>
              <p className="text-xs text-muted">Dates</p>
              <p className="tnum font-semibold">
                {fmtDate(R.startDate, { day: 'numeric', month: 'short' })} – {fmtDate(endDate, { day: 'numeric', month: 'short' })}
              </p>
              <p className="text-xs text-muted">{R.days} workdays</p>
            </div>
          </div>
          <div className="flex gap-2.5">
            <Icon name="clock" className="mt-0.5 shrink-0 text-brand" />
            <div>
              <p className="text-xs text-muted">Hours</p>
              <p className="tnum font-semibold">
                {fmtTime(R.startTime)}–{fmtTime(R.endTime)}
              </p>
            </div>
          </div>
          <div className="flex gap-2.5">
            <Icon name="hardhat" className="mt-0.5 shrink-0 text-brand" />
            <div>
              <p className="text-xs text-muted">Trades and wage terms</p>
              {R.skills.map((k) => (
                <p key={k.id} className="tnum font-semibold">
                  {k.count} {k.trade.toLowerCase()}s × {taka(k.wage)}/day
                </p>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Metric label="Agreed" value={`${agreed} of 7`} note="Each answered on their own call" />
        <Metric label="Waiting for response" value={waiting} />
        <Metric label="Places open" value={open} note={open ? 'Needs a replacement' : waiting ? 'Waiting on answers' : 'Crew complete'} />
        <Metric label="Daily labour cost" value={taka(daily)} note="For 7 workers" />
      </div>

      {s.dropout !== 'none' && (
        <div
          className={cx(
            'kk-fade-in mb-5 rounded-xl border px-4 py-4 sm:px-5',
            s.dropout === 'filled' ? 'border-ok/25 bg-ok-soft' : 'border-danger/30 bg-danger-soft',
          )}
          role="status"
        >
          {s.dropout === 'vacant' && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-danger-ink">Morning check · Sat 12 Dec, 6:34 AM</p>
                <p className="text-sm text-ink">Babul Sheikh cannot come today. 1 helper place is open at {taka(650)}/day.</p>
                <a href={href('phone', 'D')} className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand-strong">
                  Or hear the standby offer call (Call D) <Icon name="arrowRight" size={14} />
                </a>
              </div>
              <Button variant="primary" icon="swap" onClick={findReplacement}>
                Find replacement
              </Button>
            </div>
          )}
          {s.dropout === 'searching' && (
            <div className="flex items-center gap-3">
              <svg className="kk-spin size-5 text-brand" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".2" strokeWidth="3" fill="none" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
              <p className="text-sm text-ink">Offering the place to helpers who chose standby and are free today…</p>
            </div>
          )}
          {s.dropout === 'filled' && (
            <div className="grid gap-3 md:grid-cols-[1fr_1.2fr]">
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-ok-strong">
                  <Icon name="check" size={16} /> Replacement found · 6:41 AM
                </p>
                <p className="text-sm text-ink">
                  Shafiq Islam accepted the open helper place personally (key 1). Crew complete before work starts at 8 AM.
                </p>
                <p className="mt-1 text-xs text-muted">Standby is voluntary and never stops a worker taking other work.</p>
              </div>
              <ul className="flex flex-col gap-1.5 text-sm">
                {STANDBY_CHECK.map((c) => (
                  <li key={c.name} className="flex items-start gap-2">
                    <Icon name={c.ok ? 'check' : 'x'} size={15} className={cx('mt-0.5 shrink-0', c.ok ? 'text-ok' : 'text-muted')} />
                    <span>
                      <span className="font-medium">{c.name}</span> <span className="text-muted">— {c.result}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_330px] lg:items-start">
        <div className="flex flex-col gap-5">
          {(['Mason', 'Helper'] as Trade[]).map((trade) => {
            const req = R.skills.find((k) => k.trade === trade)!
            const ws = CREW.filter((w) => w.trade === trade)
            return (
              <Card key={trade}>
                <CardHeader
                  title={
                    <span>
                      {trade}s <span className="bn font-normal text-muted">· {TRADE_BN[trade]}</span>
                    </span>
                  }
                  sub={`${req.count} places · ${taka(req.wage)} per worker per day`}
                />
                <ul className="divide-y divide-line">
                  {ws.map((w) => (
                    <WorkerRow key={w.id} w={w} s={s} muted={w.id === DROPOUT_WORKER_ID && s.dropout !== 'none'} />
                  ))}
                  {trade === 'Helper' && s.dropout === 'filled' && <WorkerRow w={REPLACEMENT} s={s} />}
                  {trade === 'Helper' && (s.dropout === 'vacant' || s.dropout === 'searching') && (
                    <li className="flex items-center gap-3 border-l-4 border-danger/60 px-4 py-3.5 sm:px-5">
                      <span
                        className="grid size-9 place-items-center rounded-full border border-dashed border-danger/60 text-danger"
                        aria-hidden="true"
                      >
                        <Icon name="plus" size={16} />
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold">Open place · Helper</p>
                        <p className="text-xs text-muted">{taka(650)}/day · offered only to standby workers free today</p>
                      </div>
                      <Badge tone="wait">{s.dropout === 'searching' ? 'Offering…' : 'Vacancy'}</Badge>
                    </li>
                  )}
                  {trade === 'Helper' && (
                    <li className="flex flex-wrap items-start gap-3 bg-bg/60 px-4 py-3 sm:px-5">
                      <Avatar name={DECLINED_WORKER.name} />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-muted">
                          {DECLINED_WORKER.name} <span className="text-xs font-normal">· earlier offer</span>
                        </p>
                        <p className="text-xs text-muted">{DECLINED_WORKER.note}</p>
                      </div>
                      <Badge tone="bad" icon="x">
                        Declined
                      </Badge>
                    </li>
                  )}
                </ul>
              </Card>
            )
          })}
          <Note icon="shield">
            Picks follow simple rules: right trade, an area the worker chose, a wage at or above their own minimum, free on all days, one
            job per day. Existing crews stay together, and among equally eligible workers the one with fewer work days this month goes
            first. Declining is never penalised. {JAMAL_CREW} was proposed by its leader, but every member accepted on their own call.
          </Note>
        </div>

        <Card className="lg:sticky lg:top-20">
          <CardHeader title="Activity" sub="What happened, in order" />
          <Timeline events={s.timeline} />
        </Card>
      </div>
      <OperatingPlan areaId="crew" />
      <OperatingPlan areaId="site" />
    </>
  )
}
