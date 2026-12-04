// All people, places-of-work and records below are FICTIONAL sample data for
// the Round 1 static mockup. Nothing here is real or fetched from a service.

export type Trade = 'Mason' | 'Helper' | 'Rod binder' | 'Tile worker' | 'Electrician' | 'Carpenter' | 'Painter'

export const TRADES: Trade[] = ['Mason', 'Helper', 'Rod binder', 'Tile worker', 'Electrician', 'Carpenter', 'Painter']

export const TRADE_BN: Record<Trade, string> = {
  Mason: 'রাজমিস্ত্রি',
  Helper: 'হেল্পার',
  'Rod binder': 'রড বাঁধাই',
  'Tile worker': 'টাইলস মিস্ত্রি',
  Electrician: 'ইলেকট্রিশিয়ান',
  Carpenter: 'কাঠমিস্ত্রি',
  Painter: 'রং মিস্ত্রি',
}

export const AREAS = ['Pallabi', 'Mirpur 10', 'Mirpur 11', 'Mirpur 1', 'Kazipara', 'Kalshi', 'Agargaon', 'Shewrapara']

export interface SkillRow {
  id: string
  trade: Trade
  count: number
  wage: number
}

export interface CrewRequest {
  area: string
  landmark: string
  startDate: string // ISO yyyy-mm-dd
  days: number
  startTime: string // HH:MM
  endTime: string
  skills: SkillRow[]
}

export const SAMPLE_REQUEST: CrewRequest = {
  area: 'Pallabi',
  landmark: 'Pallabi 11, near the mosque',
  startDate: '2026-12-12',
  days: 5,
  startTime: '08:00',
  endTime: '17:00',
  skills: [
    { id: 's1', trade: 'Mason', count: 3, wage: 900 },
    { id: 's2', trade: 'Helper', count: 4, wage: 650 },
  ],
}

export const CONTRACTOR = { name: 'Karim Builders', person: 'Karim', site: 'Pallabi 11 — 5-storey residence' }

export const JAMAL_CREW = "Jamal's crew"

export type OfferStatus = 'agreed' | 'waiting' | 'declined'

export interface Worker {
  id: string
  name: string
  nameBn: string
  trade: Trade
  homeArea: string
  prefers: string
  minWage: number
  crew: string | null // null = external worker filling a gap
  isLeader?: boolean
  reason: string
  fairness?: boolean // reason uses the "fewer work days" fairness rule
}

/** Workers picked for the Pallabi sample crew (illustrative allocation result). */
export const CREW: Worker[] = [
  {
    id: 'jamal',
    name: 'Jamal Uddin',
    nameBn: 'জামাল উদ্দিন',
    trade: 'Mason',
    homeArea: 'Pallabi',
    prefers: 'Pallabi, Mirpur 11',
    minWage: 850,
    crew: JAMAL_CREW,
    isLeader: true,
    reason: "Mason · prefers Pallabi · minimum ৳850 fits ৳900 · free all 5 days · leads Jamal's crew",
  },
  {
    id: 'sohel',
    name: 'Sohel Rana',
    nameBn: 'সোহেল রানা',
    trade: 'Mason',
    homeArea: 'Mirpur 11',
    prefers: 'Mirpur 11, Pallabi',
    minWage: 850,
    crew: JAMAL_CREW,
    reason: "Mason · prefers Pallabi · wage fits · keeps Jamal's crew together",
  },
  {
    id: 'rahim',
    name: 'Rahim Mia',
    nameBn: 'রহিম মিয়া',
    trade: 'Mason',
    homeArea: 'Mirpur 10',
    prefers: 'Mirpur, Pallabi',
    minWage: 900,
    crew: null,
    reason: 'Mason · prefers Mirpur or Pallabi · minimum ৳900 fits · free all 5 days · fewer work days this month (6) than other eligible masons',
    fairness: true,
  },
  {
    id: 'kamal',
    name: 'Kamal Hossain',
    nameBn: 'কামাল হোসেন',
    trade: 'Helper',
    homeArea: 'Pallabi',
    prefers: 'Pallabi',
    minWage: 600,
    crew: JAMAL_CREW,
    reason: "Helper · prefers Pallabi · minimum ৳600 fits ৳650 · in Jamal's crew",
  },
  {
    id: 'babul',
    name: 'Babul Sheikh',
    nameBn: 'বাবুল শেখ',
    trade: 'Helper',
    homeArea: 'Pallabi',
    prefers: 'Pallabi, Kalshi',
    minWage: 600,
    crew: JAMAL_CREW,
    reason: "Helper · lives near the site · wage fits · in Jamal's crew",
  },
  {
    id: 'nasir',
    name: 'Nasir Ahmed',
    nameBn: 'নাসির আহমেদ',
    trade: 'Helper',
    homeArea: 'Mirpur 11',
    prefers: 'Mirpur 11, Pallabi',
    minWage: 620,
    crew: JAMAL_CREW,
    reason: "Helper · prefers Pallabi · minimum ৳620 fits ৳650 · in Jamal's crew",
  },
  {
    id: 'mizan',
    name: 'Mizan Ali',
    nameBn: 'মিজান আলী',
    trade: 'Helper',
    homeArea: 'Kalshi',
    prefers: 'Kalshi, Pallabi',
    minWage: 600,
    crew: null,
    reason: 'Helper · prefers Pallabi · wage fits · offered after Faruk declined · recently missed out on a filled place',
  },
]

/** A worker who declined the original offer. Shown in history; never penalised. */
export const DECLINED_WORKER = {
  id: 'faruk',
  name: 'Faruk Hasan',
  trade: 'Helper' as Trade,
  homeArea: 'Kazipara',
  note: 'Declined the offer on his call (key 2). Not penalised — stays eligible for other jobs. Place re-offered to Mizan Ali.',
}

/** Standby replacement (voluntary standby, free that day). */
export const REPLACEMENT: Worker = {
  id: 'shafiq',
  name: 'Shafiq Islam',
  nameBn: 'শফিক ইসলাম',
  trade: 'Helper',
  homeArea: 'Pallabi',
  prefers: 'Pallabi, Mirpur 11',
  minWage: 600,
  crew: null,
  reason: 'Helper · on voluntary standby · free today · prefers Pallabi · minimum ৳600 fits ৳650 · first to press 1',
}

/** Other standby candidates considered for the vacancy (illustrative). */
export const STANDBY_CHECK = [
  { name: 'Shafiq Islam', result: 'Called · pressed 1 first — place filled', ok: true },
  { name: 'Ripon Das', result: 'Called · heard “already filled”', ok: false },
  { name: 'Tanvir Alam', result: 'Not called · already on another job today (one job per day)', ok: false },
]

export const DROPOUT_WORKER_ID = 'babul'
export const OFFER_WORKER_ID = 'rahim'

export const INITIAL_OFFERS: Record<string, OfferStatus> = {
  jamal: 'agreed',
  sohel: 'agreed',
  rahim: 'waiting',
  kamal: 'agreed',
  babul: 'agreed',
  nasir: 'agreed',
  mizan: 'agreed',
}

// ---------- Daily record (Day 1 · Sat 12 Dec 2026) ----------

export type Attendance = 'present' | 'absent' | 'unmarked'
export type WorkerReport = 'full' | 'partial' | 'none' | 'awaiting'

export interface WageEntry {
  workerId: string
  attendance: Attendance
  contractorPaid: boolean
  workerReport: WorkerReport
  absenceReason?: string
}

export const INITIAL_WAGES: Record<string, WageEntry> = {
  jamal: { workerId: 'jamal', attendance: 'present', contractorPaid: true, workerReport: 'full' },
  sohel: { workerId: 'sohel', attendance: 'present', contractorPaid: true, workerReport: 'full' },
  rahim: { workerId: 'rahim', attendance: 'present', contractorPaid: true, workerReport: 'awaiting' },
  kamal: { workerId: 'kamal', attendance: 'present', contractorPaid: true, workerReport: 'full' },
  babul: { workerId: 'babul', attendance: 'present', contractorPaid: true, workerReport: 'full' },
  nasir: { workerId: 'nasir', attendance: 'present', contractorPaid: true, workerReport: 'partial' },
  mizan: { workerId: 'mizan', attendance: 'present', contractorPaid: false, workerReport: 'full' },
  shafiq: { workerId: 'shafiq', attendance: 'present', contractorPaid: true, workerReport: 'full' },
}

/** Voice complaint left by Nasir on call E (fictional transcript). */
export const VOICE_COMPLAINT = {
  workerId: 'nasir',
  bn: 'আজ ৫০০ টাকা পেয়েছি, বাকি ১৫০ টাকা পাইনি। ঠিকাদার বলেছে কাল দেবে।',
  en: 'I got 500 taka today; the other 150 was not paid. The contractor said he would give it tomorrow.',
  length: '0:11',
}

export const WORKDAY_LABEL = 'Day 1 · Sat 12 Dec 2026'

export function workerById(id: string): Worker | undefined {
  if (id === REPLACEMENT.id) return REPLACEMENT
  return CREW.find((w) => w.id === id)
}

export function wageFor(trade: Trade): number {
  return SAMPLE_REQUEST.skills.find((s) => s.trade === trade)?.wage ?? 0
}

// ---------- Crew leader (sardar) dashboard ----------

export interface CrewMember {
  id: string
  name: string
  trade: Trade
  homeArea: string
  daysThisMonth: number
  /** Availability for tomorrow (Sun 13 Dec) */
  tomorrow: 'booked' | 'free' | 'unavailable'
  note?: string
  standby?: boolean
}

/** Jamal's crew: five members are on the Pallabi job, four are not. */
export const SARDAR_CREW: CrewMember[] = [
  { id: 'jamal', name: 'Jamal Uddin', trade: 'Mason', homeArea: 'Pallabi', daysThisMonth: 14, tomorrow: 'booked', note: 'Pallabi 11 · Day 2' },
  { id: 'sohel', name: 'Sohel Rana', trade: 'Mason', homeArea: 'Mirpur 11', daysThisMonth: 12, tomorrow: 'booked', note: 'Pallabi 11 · Day 2' },
  { id: 'kamal', name: 'Kamal Hossain', trade: 'Helper', homeArea: 'Pallabi', daysThisMonth: 11, tomorrow: 'booked', note: 'Pallabi 11 · Day 2' },
  { id: 'babul', name: 'Babul Sheikh', trade: 'Helper', homeArea: 'Pallabi', daysThisMonth: 9, tomorrow: 'booked', note: 'Pallabi 11 · Day 2' },
  { id: 'nasir', name: 'Nasir Ahmed', trade: 'Helper', homeArea: 'Mirpur 11', daysThisMonth: 13, tomorrow: 'booked', note: 'Pallabi 11 · Day 2' },
  { id: 'selim', name: 'Selim Reza', trade: 'Mason', homeArea: 'Mirpur 11', daysThisMonth: 7, tomorrow: 'free' },
  { id: 'rubel', name: 'Rubel Hossain', trade: 'Helper', homeArea: 'Pallabi', daysThisMonth: 5, tomorrow: 'free' },
  { id: 'habib', name: 'Habib Mollah', trade: 'Helper', homeArea: 'Kalshi', daysThisMonth: 8, tomorrow: 'free', standby: true },
  { id: 'arif', name: 'Arif Khan', trade: 'Rod binder', homeArea: 'Mirpur 10', daysThisMonth: 10, tomorrow: 'unavailable', note: 'Said not available on Sunday' },
]

export const PALLABI_CREW_IDS = ['jamal', 'sohel', 'kamal', 'babul', 'nasir']

/** An open request that Jamal can propose crew members for. */
export const OPEN_REQUEST = {
  id: 'kazipara',
  contractor: 'Nur Builders',
  site: 'Kazipara, behind the primary school',
  dates: 'Mon 14 – Tue 15 Dec',
  days: 2,
  hours: '8:00 AM–5:00 PM',
  needs: [
    { trade: 'Mason' as Trade, count: 1, wage: 900 },
    { trade: 'Helper' as Trade, count: 2, wage: 650 },
  ],
}

/** Deterministic answers each proposed member gives on their own call. */
export const PROPOSAL_ANSWERS: Record<string, OfferStatus> = {
  selim: 'agreed',
  rubel: 'waiting',
  habib: 'declined',
}
