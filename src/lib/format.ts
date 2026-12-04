import type { WageEntry } from '../data/sample'

const nf = new Intl.NumberFormat('en-IN')

/** ৳900, ৳1,500, ৳26,200 (South-Asian grouping). */
export const taka = (n: number) => `৳${nf.format(n)}`

const BN_DIGITS = '০১২৩৪৫৬৭৮৯'
export const bnDigits = (s: string | number) => String(s).replace(/\d/g, (d) => BN_DIGITS[Number(d)])

export function fmtTime(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number)
  if (Number.isNaN(h)) return hhmm
  const ap = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m ?? 0).padStart(2, '0')} ${ap}`
}

export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' }) {
  const d = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-GB', opts)
}

export function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00`)
  d.setDate(d.getDate() + n)
  const p = (x: number) => String(x).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export type Combined = 'both' | 'disputed' | 'awaiting-worker' | 'awaiting-contractor' | 'no-work'

export function combinedState(w: WageEntry): Combined {
  if (w.attendance === 'absent') return 'no-work'
  if (w.attendance === 'unmarked' || !w.contractorPaid) return 'awaiting-contractor'
  if (w.workerReport === 'awaiting') return 'awaiting-worker'
  if (w.workerReport === 'full') return 'both'
  return 'disputed'
}

export const REPORT_LABEL: Record<WageEntry['workerReport'], string> = {
  full: 'Full wage received',
  partial: 'Partly paid',
  none: 'Not received',
  awaiting: 'Awaiting wage call',
}
