import { Icon, type IconName } from '../components/Icon'
import { Card, LinkButton } from '../components/ui'
import { href } from '../lib/router'

const ROLES: { icon: IconName; title: string; who: string; does: string[]; uses: string; link: string; linkLabel: string }[] = [
  {
    icon: 'clipboard',
    title: 'Contractor',
    who: 'Pays for coordination · smartphone or laptop',
    does: [
      'Requests a crew: trades, headcount, days, hours, daily wage',
      'Sees exactly who has agreed, who is waiting, who declined',
      'Gets a replacement when someone drops out',
      'Keeps an attendance and wage record per day',
    ],
    uses: 'Web app',
    link: '#/request',
    linkLabel: 'Request a crew',
  },
  {
    icon: 'users',
    title: 'Crew leader (sardar)',
    who: 'Free · coordinates a private crew',
    does: [
      'Keeps a private crew list and sees who is free tomorrow',
      'Proposes crew members for a request',
      'Each member still accepts or declines personally',
      'Tracks crew work days and pay status',
    ],
    uses: 'Simple web dashboard',
    link: '#/sardar',
    linkLabel: 'Open crew dashboard',
  },
  {
    icon: 'phone',
    title: 'Worker',
    who: 'Free, always · any phone, even a button phone',
    does: [
      'Registers by missed call and Bangla voice',
      'Hears place, dates, hours and wage on a call',
      'Presses 1 to accept or 2 to decline — personally',
      'Confirms after work whether the wage was paid',
    ],
    uses: 'Voice call + keypad',
    link: '#/phone/A',
    linkLabel: 'Hear the calls',
  },
]

const STEPS: { n: number; title: string; text: string; route: '#/request' | '#/crew' | '#/phone/C' | '#/wages' }[] = [
  { n: 1, title: 'Request a crew', text: 'Site landmark, dates, hours, trades × count, daily wage per trade.', route: '#/request' },
  { n: 2, title: 'Confirm worker-by-worker', text: 'Every worker hears the terms on their own call and presses 1 or 2.', route: '#/crew' },
  { n: 3, title: 'Fill a vacancy', text: 'A morning drop-out is offered to standby workers who are free that day.', route: '#/phone/C' },
  {
    n: 4,
    title: 'Record attendance and wage',
    text: 'Contractor marks the day; worker confirms the wage on a short call.',
    route: '#/wages',
  },
]

export function Overview() {
  return (
    <div className="flex flex-col gap-8">
      <section className="grid gap-6 rounded-2xl bg-ink px-6 py-8 text-white sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-10">
        <div>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Construction crews, coordinated before the workday starts.
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/80">
            Contractors request a crew. Workers hear the job on an ordinary phone call and confirm it themselves with the keypad. When
            someone drops out, the gap is offered to standby workers. Afterwards, both sides record the attendance and the agreed wage.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={href('request')} variant="primary" iconRight="arrowRight" className="">
              Open workspace
            </LinkButton>
            <LinkButton href={href('phone', 'B')} className="border-white/25 bg-transparent text-white hover:bg-white/10" icon="phone">
              Try the worker phone
            </LinkButton>
          </div>
        </div>
        <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3 lg:grid-cols-1">
          {[
            ['Construction only', 'Masons, helpers, rod binders, tile and electrical work in Dhaka.'],
            ['Voice-first', 'Workers never need a smartphone and never pay.'],
            ['Two-sided record', 'The wage record documents both answers. It is not a payment guarantee.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <dt className="font-semibold">{t}</dt>
              <dd className="mt-0.5 text-white/70">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="roles-h">
        <h2 id="roles-h" className="mb-3 text-lg font-semibold">
          Three roles, one crew
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {ROLES.map((r) => (
            <Card key={r.title} as="article" className="flex flex-col p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-brand-soft text-brand">
                  <Icon name={r.icon} size={20} />
                </span>
                <div>
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="text-xs text-muted">{r.who}</p>
                </div>
              </div>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-ink/85">
                {r.does.map((d) => (
                  <li key={d} className="flex gap-2">
                    <Icon name="check" size={15} className="mt-0.5 shrink-0 text-brand-strong" />
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                <p className="text-xs font-medium text-muted">Uses: {r.uses}</p>
                <a href={r.link} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-strong">
                  {r.linkLabel} <Icon name="arrowRight" size={14} />
                </a>
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-3 flex items-start gap-2 text-sm text-muted">
          <Icon name="shield" size={16} className="mt-0.5 shrink-0" />A crew leader can propose members but never accepts on a worker's
          behalf. Declining is never penalised, and standby is voluntary.
        </p>
      </section>

      <section aria-labelledby="flow-h">
        <h2 id="flow-h" className="mb-3 text-lg font-semibold">
          How it works
        </h2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n}>
              <a
                href={s.route}
                className="group flex h-full flex-col rounded-xl border border-line bg-surface p-4 transition-colors hover:border-brand/40"
              >
                <span className="tnum grid size-7 place-items-center rounded-full bg-brand text-xs font-bold text-ink">{s.n}</span>
                <span className="mt-3 font-semibold">{s.title}</span>
                <span className="mt-1 text-sm text-muted">{s.text}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-brand-strong">
                  Open <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <Card className="p-5">
        <h2 className="font-semibold">Example: one crew, start to finish</h2>
        <p className="mt-1 text-sm text-muted">
          Karim, a contractor, needs <strong className="text-ink">3 masons at ৳900</strong> and{' '}
          <strong className="text-ink">4 helpers at ৳650</strong> per day for 5 days at a Pallabi site (Pallabi 11, near the mosque), 8:00
          AM–5:00 PM. Jamal's crew covers most places; Rahim, a mason, fills the last one. On the first morning one helper cannot come and a
          standby helper takes the place.
        </p>
      </Card>
    </div>
  )
}
