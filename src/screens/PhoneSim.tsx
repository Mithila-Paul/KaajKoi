import { useCallback, useEffect, useRef } from 'react'
import { Icon } from '../components/Icon'
import { OperatingPlan } from '../components/OperatingPlan'
import { useToast } from '../components/Toast'
import { Badge, Card, CardHeader, LinkButton, PageHeader, cx } from '../components/ui'
import { CALLS, CALL_ORDER, type CallScript } from '../data/calls'
import { combinedState, REPORT_LABEL, taka } from '../lib/format'
import { href, navigate } from '../lib/router'
import { useDemo, type CallId, type PhoneState } from '../state/demo'

const KEYS: [string, string][] = [
  ['1', '১'],
  ['2', '২'],
  ['3', '৩'],
  ['4', '৪'],
  ['5', '৫'],
  ['6', '৬'],
  ['7', '৭'],
  ['8', '৮'],
  ['9', '৯'],
  ['*', ''],
  ['0', '০'],
  ['#', ''],
]

function fresh(call: CallId): PhoneState {
  return { call, step: 'ringing', log: [] }
}

export function PhoneSim({ param }: { param?: string }) {
  const { state, dispatch } = useDemo()
  const toast = useToast()
  const routeCall = (CALL_ORDER as string[]).includes(param ?? '') ? (param as CallId) : null
  const phone = state.phone
  const script: CallScript = CALLS[phone.call]
  const prompt = script.prompts[phone.step]
  const logRef = useRef<HTMLOListElement>(null)

  // Keep the URL and the phone state in step (deep link #/phone/C opens call C).
  useEffect(() => {
    if (routeCall && routeCall !== phone.call) dispatch({ type: 'phone', phone: fresh(routeCall) })
  }, [routeCall, phone.call, dispatch])

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [phone.log.length])

  const setPhone = useCallback((p: PhoneState) => dispatch({ type: 'phone', phone: p }), [dispatch])

  const answer = useCallback(() => {
    if (phone.step !== 'ringing') return
    const first = script.prompts[script.start]
    setPhone({ ...phone, step: script.start, log: [{ from: 'system', text: first.bn }] })
  }, [phone, script, setPhone])

  const hangUp = useCallback(() => {
    if (phone.step === 'ringing' || phone.step === 'ended') return
    setPhone({ ...phone, step: 'ended', log: [...phone.log, { from: 'system', text: 'কল শেষ। (Call ended)' }] })
  }, [phone, setPhone])

  const speak = useCallback(() => {
    if (!prompt?.speak) return
    const next = script.prompts[prompt.speak.next]
    setPhone({
      ...phone,
      step: prompt.speak.next,
      log: [...phone.log, { from: 'worker', text: prompt.speak.bn }, { from: 'system', text: next.bn }],
    })
  }, [phone, prompt, script, setPhone])

  const press = useCallback(
    (k: string) => {
      if (phone.step === 'ringing') {
        answer()
        return
      }
      if (!prompt || prompt.final || phone.step === 'ended') {
        toast('The call has finished. Use “Replay call” to run it again.', 'neutral')
        return
      }
      const out = prompt.keys?.[k]
      if (!out && prompt.speak) {
        setPhone({ ...phone, log: [...phone.log, { from: 'worker', text: `${k} — এখন কথা বলুন (speak now)` }] })
        return
      }
      if (!out) {
        setPhone({ ...phone, log: [...phone.log, { from: 'worker', text: `${k} — এই ধাপে ব্যবহার হয় না (not used here)` }] })
        return
      }
      const next = script.prompts[out.next]
      setPhone({
        ...phone,
        step: out.next,
        log: [...phone.log, { from: 'worker', text: out.say }, { from: 'system', text: next.bn }],
      })
      if (out.action) dispatch(out.action)
      if (phone.call === 'C' && out.next === 'notcoming') toast('Vacancy opened on the crew result. Find a replacement there.', 'bad')
      if (phone.call === 'B' && out.next === 'accepted') toast("Rahim's agreement is now shown on the crew result.", 'good')
      if (phone.call === 'A' && next.final) toast('Profile saved only after the worker confirmed it with the keypad.', 'good')
      if (phone.call === 'D' && out.next === 'won')
        toast(
          state.dropout === 'vacant' || state.dropout === 'searching'
            ? 'Place filled — shown on the crew result.'
            : 'No place is open right now; run Call C first.',
          state.dropout === 'vacant' || state.dropout === 'searching' ? 'good' : 'neutral',
        )
      if (phone.call === 'E' && next.final) toast('Wage answer added to the daily record.', next.final === 'good' ? 'good' : 'bad')
    },
    [phone, prompt, script, answer, setPhone, dispatch, toast, state.dropout],
  )

  // Physical keyboard: digits, * and #; Enter answers.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return
      if (/^[0-9*#]$/.test(e.key)) {
        e.preventDefault()
        press(e.key)
      } else if (e.key === 'Enter' && phone.step === 'ringing' && t.tagName !== 'BUTTON' && t.tagName !== 'A') {
        answer()
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [press, answer, phone.step])

  const switchCall = (id: CallId) => {
    dispatch({ type: 'phone', phone: fresh(id) })
    navigate('phone', id)
  }

  const progress = phone.step === 'ringing' ? 0 : phone.step === 'ended' ? script.total : (prompt?.progress ?? 0)
  const inCall = phone.step !== 'ringing' && phone.step !== 'ended'

  return (
    <>
      <PageHeader
        eyebrow="Worker · any phone"
        title="Worker phone simulator"
        sub="How a worker hears and answers KaajKoi calls on an ordinary button phone. Click the keys, or type 1, 2, 3 on your keyboard."
      />

      <div role="tablist" aria-label="Call scripts" className="mb-5 flex flex-wrap gap-2">
        {CALL_ORDER.map((id) => {
          const c = CALLS[id]
          const active = id === phone.call
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              onClick={() => switchCall(id)}
              className={cx(
                'rounded-lg border px-3 py-2 text-left text-sm transition-colors',
                active ? 'border-brand bg-brand-soft text-brand-strong' : 'border-line-strong bg-surface text-ink hover:bg-bg',
              )}
            >
              <span className="font-semibold">Call {id}</span> · {c.label}
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
        {/* ---------- the phone ---------- */}
        <div className="mx-auto w-full max-w-[320px]">
          <div
            className="rounded-[38px] bg-[#141414] p-4 pb-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]"
            aria-label="Button phone"
            role="group"
          >
            <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-black/40" aria-hidden="true" />
            {/* screen */}
            <div
              className="flex min-h-[236px] flex-col rounded-xl border-4 border-black bg-[#ffe6d2] px-3.5 py-3 text-[#121212]"
              aria-live="polite"
            >
              <div className="tnum flex items-center justify-between text-[11px] font-semibold opacity-70">
                <span>KaajKoi · কাজকই</span>
                <span>
                  {script.short} {progress}/{script.total}
                </span>
              </div>
              <div className="mt-1 h-1 rounded-full bg-black/10" aria-hidden="true">
                <div className="h-1 rounded-full bg-brand transition-all" style={{ width: `${(progress / script.total) * 100}%` }} />
              </div>

              {phone.step === 'ringing' && (
                <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
                  <span className="grid size-12 place-items-center rounded-full bg-brand text-ink motion-safe:animate-pulse">
                    <Icon name="call" size={22} />
                  </span>
                  <p className="bn text-[15px] font-semibold">কাজকই থেকে কল আসছে</p>
                  <p className="text-xs opacity-70">To: {script.worker} · press the green key</p>
                </div>
              )}
              {prompt && (
                <div className="kk-fade-in mt-2.5 flex-1" key={phone.step + phone.log.length}>
                  <p className="bn text-[15px] font-medium leading-7">{prompt.bn}</p>
                  {prompt.final && (
                    <p
                      className={cx(
                        'mt-2 inline-flex items-center gap-1 text-xs font-semibold',
                        prompt.final === 'good' ? 'text-ok-strong' : prompt.final === 'bad' ? 'text-danger-ink' : 'text-muted',
                      )}
                    >
                      <Icon name={prompt.final === 'good' ? 'check' : prompt.final === 'bad' ? 'alert' : 'info'} size={13} /> Recorded
                    </p>
                  )}
                  {prompt.speak && (
                    <button
                      type="button"
                      onClick={speak}
                      aria-label="Speak sample answer"
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-white hover:bg-black"
                    >
                      <Icon name="mic" size={16} className="text-brand" />
                      <span className="bn">বলুন</span> · Speak sample answer
                    </button>
                  )}
                </div>
              )}
              {phone.step === 'ended' && (
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <p className="bn text-[15px] font-semibold">কল শেষ</p>
                  <p className="text-xs opacity-70">Call ended</p>
                </div>
              )}
            </div>

            {/* call / end keys */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={answer}
                disabled={phone.step !== 'ringing'}
                aria-label="Answer call"
                className="flex h-10 items-center justify-center rounded-full bg-[#2f8a5c] text-white transition-opacity hover:bg-[#28794f] focus-visible:outline-white disabled:opacity-40"
              >
                <Icon name="call" size={18} />
              </button>
              <button
                type="button"
                onClick={hangUp}
                disabled={!inCall}
                aria-label="End call"
                className="flex h-10 items-center justify-center rounded-full bg-[#b0473a] text-white transition-opacity hover:bg-[#9b3d31] focus-visible:outline-white disabled:opacity-40"
              >
                <Icon name="call" size={18} className="rotate-[135deg]" />
              </button>
            </div>

            {/* keypad */}
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {KEYS.map(([k, bn]) => {
                const live = !!prompt?.keys?.[k] && !prompt.final
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => press(k)}
                    aria-label={`Key ${k}`}
                    className={cx(
                      'flex h-12 flex-col items-center justify-center rounded-2xl text-white transition-colors focus-visible:outline-white active:translate-y-px',
                      live ? 'bg-[#2c2c2c] ring-1 ring-brand hover:bg-[#383838]' : 'bg-[#242424] hover:bg-[#2c2c2c]',
                    )}
                  >
                    <span className="tnum text-lg font-semibold leading-none">{k}</span>
                    {bn && <span className="bn text-[10px] leading-none opacity-60">{bn}</span>}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={() => setPhone(fresh(phone.call))}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-brand-strong hover:bg-brand-soft"
            >
              <Icon name="replay" size={15} /> Replay call
            </button>
          </div>
        </div>

        {/* ---------- context panel ---------- */}
        <div className="flex min-w-0 flex-col gap-4">
          <Card>
            <CardHeader title={`Call ${script.id} · ${script.label}`} sub={`${script.worker} (${script.workerTrade}) · ${script.when}`} />
            <div className="grid gap-4 px-4 py-4 sm:px-5 md:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Keys in this call</p>
                <ul className="flex flex-col gap-1.5 text-sm">
                  {script.legend.map(([k, t]) => (
                    <li key={k} className="flex items-start gap-2">
                      <kbd className="tnum grid size-6 shrink-0 place-items-center rounded-md border border-line-strong bg-bg text-xs font-bold">
                        {k === 'mic' ? <Icon name="mic" size={13} aria-label="Speak" /> : k}
                      </kbd>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Current prompt in English</p>
                <p className="text-sm text-ink/85">
                  {prompt
                    ? prompt.en
                    : phone.step === 'ringing'
                      ? 'Phone is ringing. Answer with the green key or press any number key.'
                      : 'The call has ended.'}
                </p>
              </div>
            </div>
          </Card>

          <Outcome call={phone.call} step={phone.step} />

          <Card>
            <CardHeader title="Call transcript" sub="What the system said and which keys were pressed." />
            {phone.log.length === 0 ? (
              <p className="px-5 py-6 text-sm text-muted">The transcript starts when the call is answered.</p>
            ) : (
              <ol ref={logRef} className="flex max-h-72 flex-col gap-2 overflow-y-auto px-4 py-4 sm:px-5">
                {phone.log.map((l, i) => (
                  <li key={i} className={cx('flex', l.from === 'worker' && 'justify-end')}>
                    <span
                      className={cx(
                        'bn max-w-[85%] rounded-xl px-3 py-1.5 text-sm',
                        l.from === 'system' ? 'bg-bg text-ink' : 'bg-ink text-white',
                      )}
                    >
                      <span className="sr-only">{l.from === 'system' ? 'KaajKoi: ' : 'Worker: '}</span>
                      {l.text}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </Card>
        </div>
      </div>
      <OperatingPlan areaId="voice" />
    </>
  )
}

function Outcome({ call, step }: { call: CallId; step: string }) {
  const { state } = useDemo()

  if (call === 'A') {
    const heard = !['ringing', 'speak1', 'speak2'].includes(step)
    const viaKeypad = step === 'keypad' || step === 'doneKeypad'
    const saved = step === 'done' || step === 'doneKeypad'
    const fields: [string, string, string][] = [
      ['Skill', 'রাজমিস্ত্রি', 'Mason'],
      ['Preferred areas', 'মিরপুর বা পল্লবী', 'Mirpur, Pallabi'],
      ['Minimum daily wage', '৯০০ টাকার কমে না', '৳900'],
    ]
    return (
      <Card>
        <CardHeader
          title="Profile from the spoken answer"
          sub="Words are matched to fixed lists (trades, neighbourhoods) and read back. Nothing is saved until the worker presses 1."
          right={
            saved ? (
              <Badge tone="good">{viaKeypad ? 'Saved via keypad menus' : 'Confirmed with key 1'}</Badge>
            ) : viaKeypad ? (
              <Badge tone="wait">Keypad fallback</Badge>
            ) : heard ? (
              <Badge tone="wait">Waiting for key 1</Badge>
            ) : (
              <Badge tone="neutral" icon="mic">
                Listening
              </Badge>
            )
          }
        />
        {heard ? (
          <>
            <p className="bn border-b border-line px-4 py-3 text-[15px] sm:px-5">
              <span className="mr-2 text-xs font-semibold text-muted">Heard:</span>“আমি রাজমিস্ত্রি, মিরপুর বা পল্লবী, ৯০০ টাকার কমে না।”
            </p>
            <dl className="grid gap-3 px-4 py-4 sm:grid-cols-3 sm:px-5">
              {fields.map(([label, bn, en]) => (
                <div key={label} className={cx('rounded-lg px-3 py-2.5', viaKeypad ? 'bg-bg opacity-60' : 'bg-brand-soft')}>
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="font-semibold">{en}</dd>
                  <dd className="bn text-xs text-muted">from “{bn}”</dd>
                </div>
              ))}
            </dl>
            {viaKeypad && (
              <p className="border-t border-line px-4 py-2.5 text-xs text-muted sm:px-5">
                The read-back was rejected twice, so the call switched to keypad menus instead of guessing.
              </p>
            )}
          </>
        ) : (
          <p className="px-5 py-5 text-sm text-muted">Answer the call, then press “Speak sample answer” on the phone screen.</p>
        )}
      </Card>
    )
  }

  if (call === 'D') {
    const d = state.dropout
    return (
      <Card className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <p className="text-sm font-semibold">Pallabi · open helper place</p>
          <p className="text-sm text-muted">
            {d === 'none'
              ? 'No place is open yet. This call only goes out after a drop-out (Call C, key 2).'
              : d === 'filled'
                ? 'Filled by Shafiq Islam. Others who press 1 later hear “already filled”.'
                : 'Offered to standby helpers who are free today. The first to press 1 gets it.'}
          </p>
          <p className="mt-1 text-xs text-muted">Standby is voluntary and never stops a worker taking other work.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {d === 'filled' ? (
            <Badge tone="good" icon="swap">
              Replacement found
            </Badge>
          ) : d === 'none' ? (
            <Badge tone="neutral" icon="info">
              No vacancy
            </Badge>
          ) : (
            <Badge tone="wait">Place open</Badge>
          )}
          {d === 'none' ? (
            <LinkButton href={href('phone', 'C')} iconRight="arrowRight" className="py-1.5">
              Call C
            </LinkButton>
          ) : (
            <LinkButton href={href('crew')} iconRight="arrowRight" className="py-1.5" variant={d === 'filled' ? 'secondary' : 'primary'}>
              Crew result
            </LinkButton>
          )}
        </div>
      </Card>
    )
  }

  if (call === 'B') {
    const st = state.offers.rahim
    return (
      <Card className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div>
          <p className="text-sm font-semibold">What the contractor sees</p>
          <p className="text-sm text-muted">Rahim Mia · Mason · {taka(900)}/day</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {st === 'agreed' ? (
            <Badge tone="good">Agreed</Badge>
          ) : st === 'declined' ? (
            <Badge tone="bad" icon="x">
              Declined
            </Badge>
          ) : (
            <Badge tone="wait">Waiting for response</Badge>
          )}
          {st !== 'waiting' && (
            <LinkButton href={href('crew')} iconRight="arrowRight" className="py-1.5">
              Crew result
            </LinkButton>
          )}
          {st === 'agreed' && (
            <LinkButton href={href('phone', 'C')} iconRight="arrowRight" className="py-1.5" variant="primary">
              Next: morning check
            </LinkButton>
          )}
        </div>
      </Card>
    )
  }

  if (call === 'C') {
    const mc = state.morningCheck
    return (
      <Card className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div>
          <p className="text-sm font-semibold">What the contractor sees</p>
          <p className="text-sm text-muted">
            {mc === 'not-coming'
              ? state.dropout === 'filled'
                ? 'Babul cannot come. The place has been filled by a standby helper.'
                : 'Babul cannot come. 1 helper place is open before 8 AM.'
              : mc === 'coming'
                ? 'Babul confirmed for today.'
                : 'Morning check not answered yet.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {mc === 'not-coming' ? (
            state.dropout === 'filled' ? (
              <Badge tone="good" icon="swap">
                Replacement found
              </Badge>
            ) : (
              <Badge tone="bad">Place open</Badge>
            )
          ) : mc === 'coming' ? (
            <Badge tone="good">Coming</Badge>
          ) : (
            <Badge tone="wait">Waiting</Badge>
          )}
          {mc === 'not-coming' && (
            <LinkButton href={href('crew')} variant="primary" iconRight="arrowRight" className="py-1.5">
              {state.dropout === 'filled' ? 'View crew' : 'Find replacement'}
            </LinkButton>
          )}
        </div>
      </Card>
    )
  }

  // Call E — compare the worker's report with the contractor's record.
  const w = state.wages.rahim
  const c = combinedState(w)
  const answered = w.workerReport !== 'awaiting'
  return (
    <Card>
      <CardHeader title="Compared with the contractor's record" sub="Rahim Mia · Day 1 · agreed wage ৳900" />
      <div className="grid gap-3 px-4 py-4 sm:grid-cols-3 sm:px-5">
        <div className="rounded-lg bg-bg px-3 py-2.5">
          <p className="text-xs text-muted">Contractor marked</p>
          <p className="text-sm font-semibold">{w.contractorPaid ? `Present · paid ${taka(900)}` : 'Not marked yet'}</p>
        </div>
        <div className="rounded-lg bg-bg px-3 py-2.5">
          <p className="text-xs text-muted">Worker reported</p>
          <p className="text-sm font-semibold">{REPORT_LABEL[w.workerReport]}</p>
        </div>
        <div className="flex flex-col items-start justify-center gap-1.5">
          {c === 'both' && <Badge tone="good">Both confirmed</Badge>}
          {c === 'disputed' && <Badge tone="bad">Disputed / needs review</Badge>}
          {c === 'awaiting-worker' && <Badge tone="wait">Awaiting worker</Badge>}
          {answered && (
            <a href={href('wages')} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-strong">
              Open wage record <Icon name="arrowRight" size={14} />
            </a>
          )}
        </div>
      </div>
      {step !== 'ringing' && (
        <p className="border-t border-line px-4 py-2.5 text-xs text-muted sm:px-5">This is a two-sided record, not a payment guarantee.</p>
      )}
    </Card>
  )
}
