import { useState } from 'react'
import { Icon } from '../components/Icon'
import { OperatingPlan } from '../components/OperatingPlan'
import { useToast } from '../components/Toast'
import { Avatar, Badge, Button, Card, CardHeader, Metric, Note, PageHeader, cx } from '../components/ui'
import { CREW, OPEN_REQUEST, PALLABI_CREW_IDS, SARDAR_CREW, TRADE_BN, wageFor, type CrewMember, type OfferStatus } from '../data/sample'
import { combinedState, taka } from '../lib/format'
import { href } from '../lib/router'
import { useDemo } from '../state/demo'

const neededTrades = new Set(OPEN_REQUEST.needs.map((n) => n.trade))

function eligibility(m: CrewMember): { ok: boolean; why: string } {
  if (PALLABI_CREW_IDS.includes(m.id)) return { ok: false, why: 'Booked on the Pallabi job these days (one job per day)' }
  if (m.tomorrow === 'unavailable') return { ok: false, why: m.note ?? 'Not available' }
  if (!neededTrades.has(m.trade)) return { ok: false, why: `${m.trade} is not needed for this request` }
  return { ok: true, why: `${m.trade} · free on these days · lives in ${m.homeArea}` }
}

function AnswerBadge({ st }: { st: OfferStatus }) {
  if (st === 'agreed') return <Badge tone="good">Agreed · pressed 1</Badge>
  if (st === 'declined')
    return (
      <Badge tone="bad" icon="x">
        Declined · pressed 2
      </Badge>
    )
  return <Badge tone="wait">Offer sent — waiting for worker</Badge>
}

function TomorrowBadge({ m }: { m: CrewMember }) {
  if (m.tomorrow === 'free') return <Badge tone="good">Free</Badge>
  if (m.tomorrow === 'booked')
    return (
      <Badge tone="info" icon="calendar">
        Booked
      </Badge>
    )
  return (
    <Badge tone="neutral" icon="x">
      Not available
    </Badge>
  )
}

export function CrewLeader() {
  const { state: s, dispatch } = useDemo()
  const toast = useToast()
  const [picked, setPicked] = useState<string[]>([])

  const free = SARDAR_CREW.filter((m) => m.tomorrow === 'free')
  const pallabiRows = PALLABI_CREW_IDS.map((id) => ({ id, e: s.wages[id], c: combinedState(s.wages[id]) }))
  const flagged = pallabiRows.filter((r) => r.c === 'disputed').length
  const presentRows = pallabiRows.filter((r) => r.e.attendance === 'present')
  const dueDay1 = presentRows.reduce((a, r) => a + wageFor(CREW.find((w) => w.id === r.id)!.trade), 0)
  const confirmedDay1 = presentRows.filter((r) => r.c === 'both').reduce((a, r) => a + wageFor(CREW.find((w) => w.id === r.id)!.trade), 0)

  const proposal = s.proposal
  const waitingOn = proposal ? SARDAR_CREW.filter((m) => proposal[m.id] === 'waiting') : []

  const propose = () => {
    dispatch({ type: 'propose', ids: picked })
    setPicked([])
    requestAnimationFrame(() => document.getElementById('open-request')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    toast(`Offer calls sent to ${picked.length} member${picked.length === 1 ? '' : 's'}. Each answers for themselves.`, 'good')
  }

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  return (
    <>
      <PageHeader
        eyebrow="Crew leader · Jamal Uddin"
        title="Jamal's crew"
        sub="Your private crew list. You coordinate the crew; every member accepts or declines a job on their own call."
      />

      {/* Next action */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand/40 bg-brand-soft px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand text-ink">
            <Icon name="arrowRight" size={18} />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-strong">Next action</p>
            {!proposal ? (
              <p className="font-semibold">
                Open crew request: {OPEN_REQUEST.contractor} needs 1 mason and 2 helpers in Kazipara. {free.length} members are free.
              </p>
            ) : waitingOn.length ? (
              <p className="font-semibold">
                Waiting for {waitingOn.map((m) => m.name.split(' ')[0]).join(', ')} to answer their own offer call.
              </p>
            ) : (
              <p className="font-semibold">All proposed members have answered. Review tomorrow's availability.</p>
            )}
          </div>
        </div>
        {!proposal && (
          <Button
            variant="primary"
            icon="users"
            onClick={() => document.getElementById('open-request')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Open crew request
          </Button>
        )}
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Metric label="Crew members" value={SARDAR_CREW.length} note={`${PALLABI_CREW_IDS.length} on the Pallabi job`} />
        <Metric label="Free tomorrow" value={free.length} note="Sun 13 Dec" />
        <Metric label="Open requests" value={proposal ? 0 : 1} note={proposal ? 'Proposal sent' : 'Needs your crew'} />
        <Metric label="Wage flags" value={flagged} note={flagged ? 'Needs review' : 'None open'} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-5">
          {/* Open request + propose */}
          <Card>
            <div id="open-request" className="scroll-mt-20" />
            <CardHeader
              title={`Open request · ${OPEN_REQUEST.site}`}
              sub={`${OPEN_REQUEST.contractor} · ${OPEN_REQUEST.dates} (${OPEN_REQUEST.days} days) · ${OPEN_REQUEST.hours}`}
              right={proposal ? <Badge tone="wait">Proposal sent</Badge> : <Badge tone="wait">Awaiting your crew</Badge>}
            />
            <div className="flex flex-wrap gap-2 border-b border-line px-4 py-3 sm:px-5">
              {OPEN_REQUEST.needs.map((n) => (
                <span key={n.trade} className="tnum rounded-lg bg-bg px-2.5 py-1 text-sm font-medium">
                  {n.count} {n.trade.toLowerCase()}
                  {n.count === 1 ? '' : 's'} · <span className="bn">{TRADE_BN[n.trade]}</span> · {taka(n.wage)}/day
                </span>
              ))}
            </div>

            {!proposal ? (
              <fieldset className="px-4 py-4 sm:px-5">
                <legend className="mb-2 text-sm font-semibold">Choose members to propose</legend>
                <ul className="flex flex-col gap-2">
                  {[...SARDAR_CREW]
                    .sort((a, b) => Number(eligibility(b).ok) - Number(eligibility(a).ok))
                    .map((m) => {
                      const el = eligibility(m)
                      const on = picked.includes(m.id)
                      return (
                        <li key={m.id}>
                          <label
                            className={cx(
                              'flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors',
                              !el.ok && 'cursor-not-allowed border-line bg-bg/60 opacity-60',
                              el.ok && (on ? 'cursor-pointer border-brand bg-brand-soft' : 'cursor-pointer border-line-strong hover:bg-bg'),
                            )}
                          >
                            <input
                              type="checkbox"
                              className="size-4 shrink-0 accent-[#f26b1d]"
                              disabled={!el.ok}
                              checked={on}
                              onChange={() => toggle(m.id)}
                            />
                            <Avatar name={m.name} tone="brand" />
                            <span className="min-w-0">
                              <span className="block font-semibold">{m.name}</span>
                              <span className="block text-xs text-muted">{el.why}</span>
                            </span>
                          </label>
                        </li>
                      )
                    })}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button variant="primary" icon="users" disabled={!picked.length} onClick={propose}>
                    Propose crew members{picked.length ? ` (${picked.length})` : ''}
                  </Button>
                  <p className="text-sm text-muted">Proposing is not accepting. Each member gets their own offer call and decides.</p>
                </div>
              </fieldset>
            ) : (
              <div className="px-4 py-4 sm:px-5">
                <p className="mb-3 text-sm text-muted">
                  You proposed these members. Their answers come from their own calls, not from you.
                </p>
                <ul className="flex flex-col divide-y divide-line rounded-lg border border-line">
                  {SARDAR_CREW.filter((m) => proposal[m.id]).map((m) => (
                    <li key={m.id} className="kk-fade-in flex flex-wrap items-center justify-between gap-3 px-3 py-2.5">
                      <span className="flex items-center gap-3">
                        <Avatar name={m.name} tone="brand" />
                        <span>
                          <span className="block font-semibold">{m.name}</span>
                          <span className="block text-xs text-muted">
                            {m.trade} · {taka(wageFor(m.trade))}/day
                          </span>
                        </span>
                      </span>
                      <AnswerBadge st={proposal[m.id]} />
                    </li>
                  ))}
                </ul>
                {Object.values(proposal).includes('declined') && (
                  <p className="mt-3 text-sm text-muted">
                    A decline is never penalised. Places your crew doesn't fill are offered to other eligible workers.
                  </p>
                )}
              </div>
            )}
          </Card>

          {/* Current job: individual consent */}
          <Card>
            <CardHeader
              title="Current job · Pallabi 11, near the mosque"
              sub="Karim Builders · 12–16 Dec · 8:00 AM–5:00 PM. Each member's own answer:"
              right={
                <a href={href('crew')} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-strong">
                  Contractor view <Icon name="arrowRight" size={14} />
                </a>
              }
            />
            <ul className="divide-y divide-line">
              {PALLABI_CREW_IDS.map((id) => {
                const m = SARDAR_CREW.find((x) => x.id === id)!
                const dropped = id === 'babul' && s.dropout !== 'none'
                return (
                  <li key={id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
                    <span className="flex items-center gap-3">
                      <Avatar name={m.name} tone="brand" />
                      <span>
                        <span className="block font-semibold">
                          {m.name}
                          {id === 'jamal' && <span className="ml-1.5 text-xs font-normal text-muted">(you)</span>}
                        </span>
                        <span className="block text-xs text-muted">
                          {m.trade} · {taka(wageFor(m.trade))}/day
                        </span>
                      </span>
                    </span>
                    {dropped ? (
                      <Badge tone="bad" icon="x">
                        Can't attend Day 1
                      </Badge>
                    ) : (
                      <AnswerBadge st={s.offers[id]} />
                    )}
                  </li>
                )
              })}
            </ul>
            <p className="border-t border-line px-4 py-2.5 text-xs text-muted sm:px-5">
              You proposed your crew for this job; every member agreed on their own call. Rahim Mia and Mizan Ali joined from outside the
              crew.
            </p>
          </Card>
        </div>

        {/* Roster + availability */}
        <Card className="lg:sticky lg:top-20">
          <CardHeader title="Roster · tomorrow" sub="Sunday 13 December" />
          <ul className="divide-y divide-line">
            {SARDAR_CREW.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
                <span className="flex min-w-0 items-center gap-3">
                  <Avatar name={m.name} tone="brand" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{m.name}</span>
                    <span className="block truncate text-xs text-muted">
                      {m.trade}
                      {m.tomorrow === 'booked' && m.note ? ` · ${m.note}` : ''}
                      {m.standby ? ' · on standby' : ''}
                    </span>
                  </span>
                </span>
                <TomorrowBadge m={m} />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Crew-level work and pay */}
      <Card className="mt-5">
        <CardHeader
          title="Crew work and pay"
          sub={`Pallabi Day 1 (Sat 12 Dec): ${taka(confirmedDay1)} of ${taka(dueDay1)} confirmed by both sides.`}
          right={
            <a href={href('wages')} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-strong">
              Wage record <Icon name="arrowRight" size={14} />
            </a>
          }
        />
        <div className="hidden grid-cols-[1.6fr_1fr_1fr_1.4fr] gap-3 border-b border-line px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted sm:grid">
          <span>Member</span>
          <span className="text-right">Work days this month</span>
          <span className="text-right">Day 1 wage</span>
          <span>Day 1 status</span>
        </div>
        <ul className="divide-y divide-line">
          {SARDAR_CREW.map((m) => {
            const onJob = PALLABI_CREW_IDS.includes(m.id)
            const e = s.wages[m.id]
            const c = onJob ? combinedState(e) : null
            return (
              <li
                key={m.id}
                className="grid grid-cols-2 items-center gap-x-3 gap-y-1.5 px-4 py-3 sm:grid-cols-[1.6fr_1fr_1fr_1.4fr] sm:px-5"
              >
                <span className="col-span-2 sm:col-span-1">
                  <span className="block font-semibold">{m.name}</span>
                  <span className="block text-xs text-muted">{m.trade}</span>
                </span>
                <span className="tnum text-sm sm:text-right">
                  <span className="text-muted sm:hidden">Days this month: </span>
                  {m.daysThisMonth}
                </span>
                <span className="tnum text-right text-sm">{onJob && e.attendance === 'present' ? taka(wageFor(m.trade)) : '—'}</span>
                <span className="col-span-2 sm:col-span-1">
                  {!onJob && <span className="text-sm text-muted">Not on a job this day</span>}
                  {c === 'both' && <Badge tone="good">Both confirmed</Badge>}
                  {c === 'disputed' && <Badge tone="bad">Disputed / needs review</Badge>}
                  {(c === 'awaiting-worker' || c === 'awaiting-contractor') && <Badge tone="wait">Awaiting confirmation</Badge>}
                  {c === 'no-work' && (
                    <Badge tone="neutral" icon="info">
                      Absent · worker cancelled
                    </Badge>
                  )}
                </span>
              </li>
            )
          })}
        </ul>
      </Card>
      <div className="mt-4">
        <Note icon="shield">
          Work days are spread fairly: among equally eligible workers, whoever has had fewer work days this month is offered first. A missed
          day is recorded with its reason, never as a bad rating.
        </Note>
      </div>
      <OperatingPlan areaId="crew-leader" />
    </>
  )
}
