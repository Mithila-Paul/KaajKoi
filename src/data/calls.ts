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
  final?: 'good' | 'bad' | 'neutral'
  /** Free-speech step (registration only): the worker's sample spoken answer. */
  speak?: { next: string; bn: string }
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
  A: {
    id: 'A',
    label: 'Registration',
    short: 'Registration',
    worker: 'Rahim Mia',
    workerTrade: 'Mason · gave a missed call',
    when: 'Thu 10 Dec · 8:12 PM — call-back after a missed call',
    total: 3,
    start: 'speak1',
    legend: [
      ['mic', 'Speak: work, areas and minimum wage (one sample answer)'],
      ['1', 'The read-back is correct — save it'],
      ['2', 'Say it again (after two tries: keypad menus)'],
    ],
    prompts: {
      speak1: {
        id: 'speak1',
        progress: 1,
        bn: 'কাজকই-তে স্বাগতম। বিপের পরে আপনার কাজ, এলাকা আর সর্বনিম্ন মজুরি বলুন।',
        en: 'Welcome to KaajKoi. After the beep, tell us your work, area and minimum wage.',
        speak: { next: 'readback1', bn: 'আমি রাজমিস্ত্রি, মিরপুর বা পল্লবী, ৯০০ টাকার কমে না।' },
      },
      readback1: {
        id: 'readback1',
        progress: 2,
        bn: 'আপনি বলেছেন: রাজমিস্ত্রি, মিরপুর বা পল্লবী, ৯০০ টাকা। ঠিক হলে ১, আবার বলতে ২।',
        en: 'You said: mason, Mirpur or Pallabi, 900 taka. Press 1 if correct, 2 to say it again.',
        keys: {
          '1': { next: 'done', say: '১ চাপলেন — ঠিক আছে' },
          '2': { next: 'speak2', say: '২ চাপলেন — আবার বলব' },
        },
      },
      speak2: {
        id: 'speak2',
        progress: 1,
        bn: 'আবার বলুন: আপনার কাজ, এলাকা আর সর্বনিম্ন মজুরি।',
        en: 'Please say it again: your work, area and minimum wage.',
        speak: { next: 'readback2', bn: 'আমি রাজমিস্ত্রি, মিরপুর বা পল্লবী, ৯০০ টাকার কমে না।' },
      },
      readback2: {
        id: 'readback2',
        progress: 2,
        bn: 'আপনি বলেছেন: রাজমিস্ত্রি, মিরপুর বা পল্লবী, ৯০০ টাকা। ঠিক হলে ১, আবার বলতে ২।',
        en: 'You said: mason, Mirpur or Pallabi, 900 taka. Press 1 if correct, 2 if not (we will switch to keypad menus).',
        keys: {
          '1': { next: 'done', say: '১ চাপলেন — ঠিক আছে' },
          '2': { next: 'keypad', say: '২ চাপলেন — ঠিক নয়' },
        },
      },
      keypad: {
        id: 'keypad',
        progress: 2,
        bn: 'ঠিক আছে, বোতাম দিয়ে বেছে নিন। রাজমিস্ত্রি হলে ১, হেল্পার ২, রড বাঁধাই ৩, টাইলস মিস্ত্রি ৪।',
        en: 'All right, choose with the keypad. Mason 1, helper 2, rod binder 3, tile worker 4.',
        keys: {
          '1': { next: 'doneKeypad', say: '১ চাপলেন — রাজমিস্ত্রি' },
          '2': { next: 'doneKeypad', say: '২ চাপলেন — হেল্পার' },
          '3': { next: 'doneKeypad', say: '৩ চাপলেন — রড বাঁধাই' },
          '4': { next: 'doneKeypad', say: '৪ চাপলেন — টাইলস মিস্ত্রি' },
        },
      },
      done: {
        id: 'done',
        progress: 3,
        final: 'good',
        bn: 'ধন্যবাদ, রহিম ভাই। আপনার নিবন্ধন হয়েছে। কাজের প্রস্তাব এলে আমরা কল করব। কাজকই আপনার জন্য সবসময় বিনামূল্যে।',
        en: 'Thank you, Rahim. You are registered. We will call when there is a job offer. KaajKoi is always free for you.',
      },
      doneKeypad: {
        id: 'doneKeypad',
        progress: 3,
        final: 'good',
        bn: 'আপনার কাজ রেকর্ড হয়েছে। এলাকা আর সর্বনিম্ন মজুরিও একইভাবে বোতাম দিয়ে বেছে নেবেন।',
        en: 'Your trade is recorded. Area and minimum wage are chosen the same way, with the keypad.',
      },
    },
  },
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
  D: {
    id: 'D',
    label: 'Urgent replacement',
    short: 'Standby offer',
    worker: 'Shafiq Islam',
    workerTrade: 'Helper · chose voluntary standby',
    when: 'Sat 12 Dec · 6:36 AM — only to standby workers free today',
    total: 2,
    start: 'offer',
    legend: [
      ['1', 'Take the place — the first to press 1 gets it'],
      ['2', 'Not today — no penalty, standby is voluntary'],
      ['3', 'Hear the offer again'],
    ],
    prompts: {
      offer: {
        id: 'offer',
        progress: 1,
        bn: 'জরুরি কাজ: আজ সকাল ৮টা, পল্লবী, হেল্পার, ৬৫০ টাকা। প্রথমে যিনি ১ চাপবেন, কাজটি তাঁর। না নিতে চাইলে ২, আবার শুনতে ৩।',
        en: 'Urgent job: today 8 AM, Pallabi, helper, ৳650. The first to press 1 gets it. Press 2 to pass, 3 to hear again.',
        keys: {
          '1': { next: 'won', say: '১ চাপলেন — কাজটি নেব', action: { type: 'standbyAccept' } },
          '2': { next: 'passed', say: '২ চাপলেন — আজ না' },
          '3': { next: 'offer', say: '৩ চাপলেন — আবার শুনুন' },
        },
      },
      won: {
        id: 'won',
        progress: 2,
        final: 'good',
        bn: 'কাজটি আপনার। ঠিকানা: পল্লবী ১১, মসজিদের পাশে। সকাল ৮টার মধ্যে পৌঁছাবেন।',
        en: 'The place is yours. Address: Pallabi 11, near the mosque. Please arrive by 8 AM.',
      },
      passed: {
        id: 'passed',
        progress: 2,
        final: 'neutral',
        bn: 'ঠিক আছে, কোনো সমস্যা নেই। স্ট্যান্ডবাই আপনার ইচ্ছায়; অন্য কাজ নিতে কোনো বাধা নেই।',
        en: 'No problem. Standby is your choice, and it never stops you taking other work.',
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
        en: 'Rahim, did you get your full wage today? Press 1 if yes, 2 if partly, 3 if not.',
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

export const CALL_ORDER: CallId[] = ['A', 'B', 'C', 'D', 'E']
