import { Icon } from '../components/Icon'
import { OperatingPlan } from '../components/OperatingPlan'
import { useToast } from '../components/Toast'
import { Avatar, Badge, Button, Card, CardHeader, LinkButton, Metric, Note, PageHeader, cx } from '../components/ui'
import { CREW, REPLACEMENT, VOICE_COMPLAINT, WORKDAY_LABEL, wageFor, type Attendance, type WageEntry, type Worker } from '../data/sample'
import { combinedState, REPORT_LABEL, taka, type Combined } from '../lib/format'
import { href } from '../lib/router'
import { useDemo, type ReviewStatus } from '../state/demo'

function CombinedBadge({ c }: { c: Combined }) {
  switch (c) {
    case 'both':
      return <Badge tone="good">Both confirmed</Badge>
    case 'disputed':
      return <Badge tone="bad">Disputed / needs review</Badge>
    case 'awaiting-worker':
      return <Badge tone="wait">Awaiting worker</Badge>
    case 'awaiting-contractor':
      return <Badge tone="wait">Awaiting contractor</Badge>
    case 'no-work':
      return (
        <Badge tone="neutral" icon="info">
          No work this day
        </Badge>
      )
  }
}

function ReportBadge({ r }: { r: WageEntry['workerReport'] }) {
  const tone = r === 'full' ? 'good' : r === 'awaiting' ? 'wait' : 'bad'
  return (
    <Badge tone={tone} icon={r === 'full' ? 'check' : r === 'awaiting' ? 'clock' : 'alert'}>
      {REPORT_LABEL[r]}
    </Badge>
  )
}

const select =
  'rounded-lg border border-line-strong bg-surface px-2 py-1.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20'

function AttendanceSelect({ w, e }: { w: Worker; e: WageEntry }) {
  const { dispatch } = useDemo()
  return (
    <>
      <label htmlFor={`att-${w.id}`} className="sr-only">
        Attendance for {w.name}
      </label>
      <select
        id={`att-${w.id}`}
        className={select}
        value={e.attendance}
        onChange={(ev) => dispatch({ type: 'setAttendance', workerId: w.id, attendance: ev.target.value as Attendance })}
      >
        <option value="present">Present</option>
        <option value="absent">Absent</option>
        <option value="unmarked">Not marked</option>
      </select>
    </>
  )
}

function PaidToggle({ w, e }: { w: Worker; e: WageEntry }) {
  const { dispatch } = useDemo()
  return (
    <label className={cx('inline-flex items-center gap-2 text-sm', e.attendance !== 'present' && 'opacity-50')}>
      <input
        type="checkbox"
        className="size-4 accent-[#f26b1d]"
        checked={e.contractorPaid}
        disabled={e.attendance !== 'present'}
        onChange={(ev) => dispatch({ type: 'setPaid', workerId: w.id, paid: ev.target.checked })}
      />
      {e.contractorPaid ? `Paid ${taka(wageFor(w.trade))}` : 'Mark paid'}
    </label>
  )
}

export function WageRecord() {
  const { state: s } = useDemo()

  const workers: Worker[] = s.dropout === 'filled' ? [...CREW, REPLACEMENT] : CREW
  const rows = workers.map((w) => ({ w, e: s.wages[w.id], c: combinedState(s.wages[w.id]) }))
  const present = rows.filter((r) => r.e.attendance === 'present')
  const cost = present.reduce((a, r) => a + wageFor(r.w.trade), 0)
  const both = rows.filter((r) => r.c === 'both').length
  const disputed = rows.filter((r) => r.c === 'disputed')

  return (
    <>
      <PageHeader
        eyebrow="Contractor · Pallabi site"
        title="Daily attendance and wage record"
        sub="The contractor marks attendance and payment in the app; each worker answers a short wage call. When the two answers differ, the day is flagged for review."
        actions={
          <LinkButton href={href('phone', 'E')} icon="phone">
            Wage call (Call E)
          </LinkButton>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Metric label="Workdays recorded" value={present.length} note={WORKDAY_LABEL} />
        <Metric label="Labour cost recorded" value={taka(cost)} note="At agreed wages" />
        <Metric label="Both confirmed" value={`${both} of ${rows.length}`} />
        <Metric label="Needs review" value={disputed.length} note={disputed.length ? 'Two answers differ' : 'No open flags'} />
      </div>

      <Card className="mb-5">
        <CardHeader
          title={WORKDAY_LABEL}
          sub="Change attendance or payment to see how the combined state updates."
        />
        {/* Desktop table */}
        <div className="hidden md:block">
          <table className="w-full text-sm">
            <caption className="sr-only">Attendance and wage confirmations for {WORKDAY_LABEL}</caption>
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-muted">
                <th scope="col" className="px-5 py-2.5">
                  Worker
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Attendance
                </th>
                <th scope="col" className="px-3 py-2.5 text-right">
                  Agreed wage
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Contractor record
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Worker wage call
                </th>
                <th scope="col" className="px-5 py-2.5">
                  Combined
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map(({ w, e, c }) => (
                <tr key={w.id} className={cx(c === 'disputed' && 'bg-danger-soft/40', w.id === REPLACEMENT.id && 'bg-info-soft/40')}>
                  <th scope="row" className="px-5 py-3 text-left font-normal">
                    <div className="flex items-center gap-3">
                      <Avatar name={w.name} tone={w.id === REPLACEMENT.id ? 'info' : w.crew ? 'brand' : 'neutral'} />
                      <div>
                        <p className="font-semibold">{w.name}</p>
                        <p className="text-xs text-muted">
                          {w.trade}
                          {w.id === REPLACEMENT.id ? ' · replacement' : ''}
                        </p>
                        {e.absenceReason && <p className="mt-0.5 max-w-56 text-xs text-muted">{e.absenceReason}</p>}
                      </div>
                    </div>
                  </th>
                  <td className="px-3 py-3">
                    <AttendanceSelect w={w} e={e} />
                  </td>
                  <td className="tnum px-3 py-3 text-right font-medium">{taka(wageFor(w.trade))}</td>
                  <td className="px-3 py-3">
                    <PaidToggle w={w} e={e} />
                  </td>
                  <td className="px-3 py-3">
                    {e.attendance === 'absent' ? <span className="text-muted">—</span> : <ReportBadge r={e.workerReport} />}
                  </td>
                  <td className="px-5 py-3">
                    <CombinedBadge c={c} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Mobile cards */}
        <ul className="divide-y divide-line md:hidden">
          {rows.map(({ w, e, c }) => (
            <li key={w.id} className={cx('flex flex-col gap-3 px-4 py-4', c === 'disputed' && 'bg-danger-soft/40')}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar name={w.name} tone={w.crew ? 'brand' : 'neutral'} />
                  <div>
                    <p className="font-semibold">{w.name}</p>
                    <p className="tnum text-xs text-muted">
                      {w.trade} · {taka(wageFor(w.trade))}/day
                    </p>
                  </div>
                </div>
                <CombinedBadge c={c} />
              </div>
              {e.absenceReason && <p className="text-xs text-muted">{e.absenceReason}</p>}
              <div className="flex flex-wrap items-center gap-3">
                <AttendanceSelect w={w} e={e} />
                <PaidToggle w={w} e={e} />
                {e.attendance !== 'absent' && <ReportBadge r={e.workerReport} />}
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <h2 className="mb-3 text-lg font-semibold">Flagged days</h2>
      {disputed.length === 0 ? (
        <Note>No disagreements on this day. Both sides' answers match for every worker who worked.</Note>
      ) : (
        <div className="flex flex-col gap-4">
          {disputed.map(({ w, e }) =>
            w.id === VOICE_COMPLAINT.workerId ? (
              <DisputePanel key={w.id} w={w} e={e} />
            ) : (
              <Card key={w.id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">
                    {w.name} · {w.trade}
                  </p>
                  <Badge tone="bad">Disputed / needs review</Badge>
                </div>
                <Compare agreed={wageFor(w.trade)} e={e} />
                <p className="mt-3 text-sm text-muted">No voice complaint was left on this call. Review status: Open.</p>
              </Card>
            ),
          )}
        </div>
      )}
      <p className="mt-4 flex items-center gap-2 text-sm text-muted">
        <Icon name="shield" size={16} />
        This is a two-sided record, not a payment guarantee.
      </p>
      <OperatingPlan areaId="wages" />
    </>
  )
}

function DisputePanel({ w, e }: { w: Worker; e: WageEntry }) {
  const { state: s, dispatch } = useDemo()
  const toast = useToast()
  const d = s.dispute
  return (
    <Card className="border-danger/30">
      <CardHeader
        title={
          <span className="flex flex-wrap items-center gap-2">
            {w.name} · {w.trade} · {WORKDAY_LABEL}
          </span>
        }
        sub="Created automatically because the two answers differ. It does not decide who is right."
        right={<Badge tone="bad">Disputed / needs review</Badge>}
      />
      <div className="grid gap-5 px-4 py-4 sm:px-5 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Compare agreed={wageFor(w.trade)} e={e} />
          <div className="rounded-lg border border-line bg-bg px-4 py-3">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Icon name="mic" size={16} className="text-danger" />
              Voice complaint left on the wage call
              <span className="tnum text-xs font-normal text-muted">· {VOICE_COMPLAINT.length}</span>
            </p>
            <p className="bn mt-2 text-[15px]">“{VOICE_COMPLAINT.bn}”</p>
            <p className="mt-1 text-sm text-muted">“{VOICE_COMPLAINT.en}”</p>
            <p className="mt-2 text-xs text-muted">Transcript of the voice message.</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <label htmlFor="resp" className="mb-1 block text-sm font-semibold">
              Contractor response
            </label>
            {d.responseSent ? (
              <div className="rounded-lg border border-line bg-surface px-3 py-2 text-sm">
                <p className="whitespace-pre-wrap">{d.response}</p>
                <p className="mt-1.5 flex items-center gap-1 text-xs text-muted">
                  <Icon name="check" size={13} /> Added to the record
                </p>
              </div>
            ) : (
              <>
                <textarea
                  id="resp"
                  rows={3}
                  className="w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  placeholder="e.g. ৳500 paid in cash at 5 PM; remaining ৳150 to be paid tomorrow morning."
                  value={d.response}
                  onChange={(ev) => dispatch({ type: 'disputeResponse', text: ev.target.value })}
                />
                <Button
                  className="mt-2"
                  icon="message"
                  disabled={!d.response.trim()}
                  onClick={() => {
                    dispatch({ type: 'sendDisputeResponse' })
                    toast('Contractor response added to the record.', 'good')
                  }}
                >
                  Add response
                </Button>
              </>
            )}
          </div>
          <div>
            <label htmlFor="review" className="mb-1 block text-sm font-semibold">
              Review status
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <select
                id="review"
                className={select}
                value={d.review}
                onChange={(ev) => {
                  dispatch({ type: 'review', status: ev.target.value as ReviewStatus })
                  toast(`Review status set to ${ev.target.value}.`, 'neutral')
                }}
              >
                <option value="open">Open</option>
                <option value="resolved">Resolved</option>
                <option value="unresolved">Unresolved</option>
              </select>
              {d.review === 'open' && <Badge tone="wait">Open</Badge>}
              {d.review === 'resolved' && <Badge tone="good">Resolved</Badge>}
              {d.review === 'unresolved' && <Badge tone="bad">Unresolved</Badge>}
            </div>
            <p className="mt-1.5 text-xs text-muted">
              Set by a KaajKoi reviewer. Unresolved disputes show on the contractor's record, so crew leaders and workers can see them
              before accepting work.
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}

function Compare({ agreed, e }: { agreed: number; e: WageEntry }) {
  return (
    <dl className="mt-1 grid grid-cols-3 gap-2 text-sm">
      <div className="rounded-lg bg-bg px-3 py-2">
        <dt className="text-xs text-muted">Agreed wage</dt>
        <dd className="tnum font-semibold">{taka(agreed)}/day</dd>
      </div>
      <div className="rounded-lg bg-bg px-3 py-2">
        <dt className="text-xs text-muted">Contractor says</dt>
        <dd className="font-semibold">{e.contractorPaid ? 'Paid in full' : 'Not marked'}</dd>
      </div>
      <div className="rounded-lg bg-danger-soft px-3 py-2">
        <dt className="text-xs text-danger-ink">Worker says</dt>
        <dd className="font-semibold text-danger-ink">{REPORT_LABEL[e.workerReport]}</dd>
      </div>
    </dl>
  )
}
