import type { Action, CallId } from '../state/demo'

// Worker call scripts (Bangla prompts from the product brief, lightly extended).
// These drive an on-screen SIMULATION only. No call is placed anywhere.

export interface Prompt {
  id: string
  progress: number
  bn: string
  en: string
  /** key -> outcome. Missing keys are "not used in this prompt". */
  keys?: Record<string, { next: string; say: string; action?: Action }>
  final?: 'good' | 'bad'
}

export interface CallScript {
  id: CallId
  label: string
  short: string
  worker: string
  workerTrade: string
  when: string
  total: number
  start: string
  legend: [string, string][]
  prompts: Record<string, Prompt>
}

export const CALLS: Record<CallId, CallScript> = {
  B: {
    id: 'B',
    label: 'Job offer and agreement',
    short: 'Offer',
    worker: 'Rahim Mia',
    workerTrade: 'Mason · button phone',
    when: 'Fri 11 Dec · 7:05 PM — the evening before',
    total: 2,
    start: 'offer',
    legend: [
      ['1', 'Accept the terms (recorded as the agreement)'],
      ['2', 'Decline — never penalised'],
      ['3', 'Hear the offer again'],
    ],
    prompts: {
      offer: {
        id: 'offer',
        progress: 1,
        bn: 'রহিম ভাই, কাজকই থেকে বলছি। পল্লবী, রাজমিস্ত্রির কাজ, ৫ দিন, সকাল ৮টা থেকে বিকেল ৫টা, দৈনিক ৯০০ টাকা। রাজি থাকলে ১, না হলে ২, আবার শুনতে ৩।',
        en: 'Rahim, this is KaajKoi. Pallabi, mason work, 5 days, 8 AM to 5 PM, ৳900 per day. Press 1 to agree, 2 if not, 3 to hear again.',
        keys: {
          '1': { next: 'accepted', say: '১ চাপলেন — রাজি', action: { type: 'offerAnswer', status: 'agreed' } },
          '2': { next: 'declined', say: '২ চাপলেন — রাজি না', action: { type: 'offerAnswer', status: 'declined' } },
          '3': { next: 'offer', say: '৩ চাপলেন — আবার শুনুন' },
        },
      },
      accepted: {
        id: 'accepted',
        progress: 2,
        final: 'good',
        bn: 'ধন্যবাদ। আপনার সম্মতি রেকর্ড করা হয়েছে। কাজ শুরু শনিবার, ১২ ডিসেম্বর, সকাল ৮টায়। ঠিকানা: পল্লবী ১১, মসজিদের পাশে।',
        en: 'Thank you. Your agreement is recorded. Work starts Saturday 12 December, 8 AM. Place: Pallabi 11, near the mosque.',
      },
      declined: {
        id: 'declined',
        progress: 2,
        final: 'bad',
        bn: 'ঠিক আছে। না বলায় আপনার কোনো ক্ষতি হবে না। পরের কাজের খবর আবার জানাব।',
        en: 'All right. Saying no will not count against you. We will call about the next job.',
      },
    },
  },
  C: {
    id: 'C',
    label: 'Morning check',
    short: 'Morning check',
    worker: 'Babul Sheikh',
    workerTrade: "Helper · Jamal's crew",
    when: 'Sat 12 Dec · 6:30 AM — each workday',
    total: 2,
    start: 'ask',
    legend: [
      ['1', 'Coming today'],
      ['2', 'Not coming — opens the place for a replacement'],
      ['3', 'Hear the site landmark again'],
    ],
    prompts: {
      ask: {
        id: 'ask',
        progress: 1,
        bn: 'শুভ সকাল, বাবুল ভাই। আজ কাজে আসছেন? আসলে ১, না আসলে ২। কাজের ঠিকানা: পল্লবী ১১, মসজিদের পাশে। ঠিকানা আবার শুনতে ৩।',
        en: 'Good morning, Babul. Are you coming to work today? Press 1 if yes, 2 if not. Site: Pallabi 11, near the mosque. Press 3 to hear the address again.',
        keys: {
          '1': { next: 'coming', say: '১ চাপলেন — আসছি', action: { type: 'morningCheck', coming: true } },
          '2': { next: 'notcoming', say: '২ চাপলেন — আসতে পারছি না', action: { type: 'morningCheck', coming: false } },
          '3': { next: 'address', say: '৩ চাপলেন — ঠিকানা আবার' },
        },
      },
      address: {
        id: 'address',
        progress: 1,
        bn: 'ঠিকানা: পল্লবী ১১, মসজিদের পাশে। কাজ শুরু সকাল ৮টায়। আসলে ১, না আসলে ২, আবার শুনতে ৩।',
        en: 'Address: Pallabi 11, near the mosque. Work starts at 8 AM. Press 1 if coming, 2 if not, 3 to hear again.',
        keys: {
          '1': { next: 'coming', say: '১ চাপলেন — আসছি', action: { type: 'morningCheck', coming: true } },
          '2': { next: 'notcoming', say: '২ চাপলেন — আসতে পারছি না', action: { type: 'morningCheck', coming: false } },
          '3': { next: 'address', say: '৩ চাপলেন — ঠিকানা আবার' },
        },
      },
      coming: {
        id: 'coming',
        progress: 2,
        final: 'good',
        bn: 'ধন্যবাদ, বাবুল ভাই। সকাল ৮টায় দেখা হবে।',
        en: 'Thank you, Babul. See you at 8 AM.',
      },
      notcoming: {
        id: 'notcoming',
        progress: 2,
        final: 'bad',
        bn: 'জানানোর জন্য ধন্যবাদ। আপনার জায়গায় অন্য কাউকে খোঁজা হচ্ছে। কারণসহ রেকর্ড হবে, খারাপ রেটিং হিসেবে নয়।',
        en: 'Thanks for letting us know. We are finding someone for your place. It is recorded with its reason, not as a bad rating.',
      },
    },
  },
  E: {
    id: 'E',
    label: 'Wage confirmation',
    short: 'Wage check',
    worker: 'Rahim Mia',
    workerTrade: 'Mason · button phone',
    when: 'Sat 12 Dec · 5:45 PM — after each workday',
    total: 2,
    start: 'ask',
    legend: [
      ['1', 'Full wage received'],
      ['2', 'Partly paid — flags the day'],
      ['3', 'Not received — flags the day'],
    ],
    prompts: {
      ask: {
        id: 'ask',
        progress: 1,
        bn: 'রহিম ভাই, আজকের পুরো মজুরি পেয়েছেন? পেলে ১, কিছুটা পেলে ২, না পেলে ৩।',
        en: "Rahim, did you get your full wage today? Press 1 if yes, 2 if partly, 3 if not.",
        keys: {
          '1': { next: 'full', say: '১ চাপলেন — পুরো পেয়েছি', action: { type: 'wageReport', workerId: 'rahim', report: 'full' } },
          '2': { next: 'flag', say: '২ চাপলেন — কিছুটা পেয়েছি', action: { type: 'wageReport', workerId: 'rahim', report: 'partial' } },
          '3': { next: 'flag', say: '৩ চাপলেন — পাইনি', action: { type: 'wageReport', workerId: 'rahim', report: 'none' } },
        },
      },
      full: {
        id: 'full',
        progress: 2,
        final: 'good',
        bn: 'ধন্যবাদ। আপনার উত্তর রেকর্ড করা হয়েছে। আজকের কাজ আপনার কাজের ইতিহাসে যোগ হলো।',
        en: "Thank you. Your answer is recorded. Today's work is added to your work history.",
      },
      flag: {
        id: 'flag',
        progress: 2,
        final: 'bad',
        bn: 'আপনার উত্তর রেকর্ড করা হয়েছে। ঠিকাদারের হিসাবের সাথে মিলিয়ে দেখা হবে, এবং ঠিকাদার ও সর্দারকে জানানো হবে।',
        en: "Your answer is recorded. It will be compared with the contractor's record, and the contractor and crew leader will be told.",
      },
    },
  },
}

export const CALL_ORDER: CallId[] = ['B', 'C', 'E']
