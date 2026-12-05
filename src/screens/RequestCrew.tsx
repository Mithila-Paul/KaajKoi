import type { FormEvent } from 'react'
import { Icon } from '../components/Icon'
import { OperatingPlan } from '../components/OperatingPlan'
import { useToast } from '../components/Toast'
import { Button, Card, CardHeader, Note, PageHeader } from '../components/ui'
import { AREAS, CONTRACTOR, TRADES, TRADE_BN, type CrewRequest, type SkillRow, type Trade } from '../data/sample'
import { addDays, fmtDate, fmtTime, taka } from '../lib/format'
import { navigate } from '../lib/router'
import { useDemo } from '../state/demo'

const input =
  'w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-[15px] text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20'
const label = 'mb-1 block text-sm font-medium text-ink'

export function RequestCrew() {
  const { state, dispatch } = useDemo()
  const toast = useToast()
  const r = state.request
  const set = (patch: Partial<CrewRequest>) => dispatch({ type: 'setRequest', request: { ...r, ...patch } })
  const setSkill = (id: string, patch: Partial<SkillRow>) =>
    set({ skills: r.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)) })

  const headcount = r.skills.reduce((a, s) => a + (s.count || 0), 0)
  const daily = r.skills.reduce((a, s) => a + (s.count || 0) * (s.wage || 0), 0)
  const total = daily * (r.days || 0)
  const endDate = r.days > 0 ? addDays(r.startDate, r.days - 1) : r.startDate

  const addRow = () => {
    const used = new Set(r.skills.map((s) => s.trade))
    const trade = TRADES.find((t) => !used.has(t)) ?? 'Helper'
    set({ skills: [...r.skills, { id: `s${Date.now()}`, trade, count: 1, wage: 700 }] })
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!r.skills.length || headcount < 1) {
      toast('Add at least one trade with one or more workers.', 'bad')
      return
    }
    dispatch({ type: 'buildCrew' })
    toast('Crew built. Each worker answers on their own call.', 'good')
    navigate('crew')
  }

  return (
    <>
      <PageHeader
        eyebrow={`Contractor · ${CONTRACTOR.name}`}
        title="Request a crew"
        sub="Say where, when, which trades and what daily wage. Each worker will hear these exact terms and decide for themselves."
      />
      <form onSubmit={submit} className="grid gap-5 lg:grid-cols-[1fr_320px] lg:items-start">
        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader title="Site" sub="The landmark is read out on the worker's call, so keep it simple." />
            <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
              <div>
                <label htmlFor="area" className={label}>Area / neighbourhood</label>
                <select id="area" className={input} value={r.area} onChange={(e) => set({ area: e.target.value })}>
                  {AREAS.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="landmark" className={label}>Site landmark</label>
                <input id="landmark" className={input} value={r.landmark} onChange={(e) => set({ landmark: e.target.value })} />
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Dates and hours" />
            <div className="grid gap-4 p-4 sm:grid-cols-4 sm:p-5">
              <div className="sm:col-span-2">
                <label htmlFor="start" className={label}>Start date</label>
                <input id="start" type="date" className={input} value={r.startDate} onChange={(e) => set({ startDate: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="days" className={label}>Workdays</label>
                <input
                  id="days"
                  type="number"
                  min={1}
                  max={30}
                  className={`${input} tnum`}
                  value={r.days}
                  onChange={(e) => set({ days: Math.max(0, Math.min(30, Number(e.target.value))) })}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="from" className={label}>Start time</label>
                <input id="from" type="time" className={input} value={r.startTime} onChange={(e) => set({ startTime: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="to" className={label}>Finish time</label>
                <input id="to" type="time" className={input} value={r.endTime} onChange={(e) => set({ endTime: e.target.value })} />
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Trades and daily wage"
              sub="Wage is per worker, per day. Only workers whose own minimum fits this wage are offered the job."
              right={
                <Button icon="plus" onClick={addRow} disabled={r.skills.length >= TRADES.length}>
                  Add trade
                </Button>
              }
            />
            <div className="flex flex-col divide-y divide-line">
              {r.skills.map((s, i) => (
                <fieldset key={s.id} className="grid grid-cols-2 items-end gap-3 px-4 py-4 sm:grid-cols-[1.4fr_0.8fr_1fr_1fr_auto] sm:px-5">
                  <legend className="sr-only">Trade row {i + 1}</legend>
                  <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`trade-${s.id}`} className={label}>Trade</label>
                    <select
                      id={`trade-${s.id}`}
                      className={input}
                      value={s.trade}
                      onChange={(e) => setSkill(s.id, { trade: e.target.value as Trade })}
                    >
                      {TRADES.map((t) => (
                        <option key={t} value={t}>
                          {t} · {TRADE_BN[t]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`count-${s.id}`} className={label}>Workers</label>
                    <input
                      id={`count-${s.id}`}
                      type="number"
                      min={1}
                      max={50}
                      className={`${input} tnum`}
                      value={s.count}
                      onChange={(e) => setSkill(s.id, { count: Math.max(0, Number(e.target.value)) })}
                    />
                  </div>
                  <div>
                    <label htmlFor={`wage-${s.id}`} className={label}>Daily wage (৳)</label>
                    <input
                      id={`wage-${s.id}`}
                      type="number"
                      min={0}
                      step={50}
                      className={`${input} tnum`}
                      value={s.wage}
                      onChange={(e) => setSkill(s.id, { wage: Math.max(0, Number(e.target.value)) })}
                    />
                  </div>
                  <div className="hidden sm:block">
                    <span className={label}>Per day</span>
                    <p className="tnum py-2 text-[15px] font-semibold">{taka(s.count * s.wage)}</p>
                  </div>
                  <div className="col-span-2 flex justify-end sm:col-span-1">
                    <Button
                      variant="ghost"
                      icon="trash"
                      aria-label={`Remove ${s.trade} row`}
                      onClick={() => set({ skills: r.skills.filter((x) => x.id !== s.id) })}
                      disabled={r.skills.length === 1}
                      className="text-muted"
                    >
                      <span className="sm:sr-only">Remove</span>
                    </Button>
                  </div>
                </fieldset>
              ))}
            </div>
          </Card>
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-20">
          <Card className="p-5">
            <h2 className="text-[15px] font-semibold">Estimate</h2>
            <p className="text-xs text-muted">Calculated in your browser from the values on this form.</p>
            <dl className="mt-4 flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Site</dt>
                <dd className="text-right font-medium">{r.landmark || r.area}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Dates</dt>
                <dd className="tnum text-right font-medium">
                  {fmtDate(r.startDate)} – {fmtDate(endDate)}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Hours</dt>
                <dd className="tnum text-right font-medium">
                  {fmtTime(r.startTime)}–{fmtTime(r.endTime)}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Headcount</dt>
                <dd className="tnum font-medium">
                  {headcount} workers ·{' '}
                  {r.skills.map((s) => `${s.count} ${s.trade.toLowerCase()}${s.count === 1 ? '' : 's'}`).join(', ')}
                </dd>
              </div>
              <div className="mt-1 flex justify-between gap-3 border-t border-line pt-3">
                <dt className="text-muted">Daily labour cost</dt>
                <dd className="tnum font-semibold">{taka(daily)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">For {r.days || 0} days</dt>
                <dd className="tnum text-lg font-semibold">{taka(total)}</dd>
              </div>
            </dl>
            <Button type="submit" variant="primary" className="mt-5 w-full py-2.5" icon="users">
              Build crew
            </Button>
          </Card>
          <Note icon="info">
            Next: crew leaders propose their members, eligible workers fill the rest, and each worker accepts or declines on
            their own call.
          </Note>
          {state.crewBuilt && (
            <a href="#/crew" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-strong">
              View current crew result <Icon name="arrowRight" size={14} />
            </a>
          )}
        </aside>
      </form>
      <OperatingPlan areaId="booking" />
    </>
  )
}
