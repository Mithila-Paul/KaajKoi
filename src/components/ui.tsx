import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
// oxlint-disable-next-line react/only-export-components
export { cx }

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-ink hover:bg-brand-hover shadow-sm',
  secondary: 'bg-surface text-ink border border-line-strong hover:bg-bg',
  ghost: 'text-ink hover:bg-ink/5',
  danger: 'bg-surface text-danger-ink border border-danger/40 hover:bg-danger-soft',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap'

export function Button({
  variant = 'secondary',
  icon,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; icon?: IconName }) {
  return (
    <button type="button" className={cx(base, variants[variant], className)} {...rest}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  )
}

export function LinkButton({
  variant = 'secondary',
  icon,
  iconRight,
  className,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; icon?: IconName; iconRight?: IconName }) {
  return (
    <a className={cx(base, variants[variant], className)} {...rest}>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {iconRight && <Icon name={iconRight} size={16} />}
    </a>
  )
}

export type Tone = 'good' | 'wait' | 'bad' | 'neutral' | 'info'

const tones: Record<Tone, { cls: string; icon: IconName }> = {
  good: { cls: 'bg-ok-soft text-ok-strong border-ok/25', icon: 'check' },
  wait: { cls: 'bg-accent-soft text-accent-ink border-accent/40', icon: 'clock' },
  bad: { cls: 'bg-danger-soft text-danger-ink border-danger/30', icon: 'alert' },
  neutral: { cls: 'bg-bg text-muted border-line-strong', icon: 'info' },
  info: { cls: 'bg-info-soft text-info-ink border-info-ink/20', icon: 'swap' },
}

export function Badge({ tone, children, icon }: { tone: Tone; children: ReactNode; icon?: IconName | null }) {
  const t = tones[tone]
  const ic = icon === undefined ? t.icon : icon
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold whitespace-nowrap', t.cls)}>
      {ic && <Icon name={ic} size={13} strokeWidth={2.2} />}
      {children}
    </span>
  )
}

export function Card({ className, children, as: As = 'section' }: { className?: string; children: ReactNode; as?: 'section' | 'div' | 'article' }) {
  return <As className={cx('rounded-xl border border-line bg-surface', className)}>{children}</As>
}

export function CardHeader({ title, sub, right }: { title: ReactNode; sub?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
        {sub && <p className="mt-0.5 text-sm text-muted">{sub}</p>}
      </div>
      {right}
    </div>
  )
}

export function PageHeader({ eyebrow, title, sub, actions }: { eyebrow?: string; title: string; sub: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0 max-w-2xl">
        {eyebrow && <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-strong">{eyebrow}</p>}
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mt-1 text-[15px] text-muted">{sub}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  )
}

export function Avatar({ name, tone = 'neutral' }: { name: string; tone?: 'neutral' | 'brand' | 'info' }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
  const cls = {
    neutral: 'bg-bg text-ink border-line-strong',
    brand: 'bg-brand-soft text-brand-strong border-brand/25',
    info: 'bg-info-soft text-info-ink border-info-ink/20',
  }[tone]
  return (
    <span aria-hidden="true" className={cx('grid size-9 shrink-0 place-items-center rounded-full border text-xs font-bold', cls)}>
      {initials}
    </span>
  )
}

export function Metric({ label, value, note }: { label: string; value: ReactNode; note?: ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-3">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="tnum mt-1 text-xl font-semibold text-ink">{value}</p>
      {note && <p className="mt-0.5 text-xs text-muted">{note}</p>}
    </div>
  )
}

export function Note({ children, tone = 'neutral', icon = 'info' }: { children: ReactNode; tone?: 'neutral' | 'warn'; icon?: IconName }) {
  return (
    <p
      className={cx(
        'flex items-start gap-2 rounded-lg px-3 py-2 text-sm',
        tone === 'warn' ? 'bg-accent-soft text-accent-ink' : 'bg-bg text-muted',
      )}
    >
      <Icon name={icon} size={16} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  )
}
