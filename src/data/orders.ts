import { formatSum } from '../lib/format'

export type Direction = 'Gilam' | 'Ximchistka' | 'Cleaning'

export type PayMethod = 'Naqd' | 'Karta' | 'Click'

export type OrderItem = { name: string; detail?: string; sum: number }
export type Payment = { at: string; amount: number; method: PayMethod }
export type HistoryEntry = { at: string; text: string }

export type Order = {
  id: string
  /** dd.mm, shown in lists */
  date: string
  client: string
  phone: string
  dir: Direction
  status: string
  /** design badge tone (b-gray, b-teal, …) */
  badge: string
  /** dd.mm */
  due: string
  sum: number
  rest: number
  /* Optional details: orders created in the app have them, the sample orders do not. */
  address?: string
  items?: OrderItem[]
  payments?: Payment[]
  history?: HistoryEntry[]
}

/** Status steps of each direction, in order. */
export const STATUS_FLOW: Record<Direction, string[]> = {
  Gilam: ['Yangi', 'Jarayonda', 'Tayyor', "Yo'lda", 'Topshirildi'],
  Ximchistka: ['Yangi', 'Jarayonda', 'Tayyor', 'Topshirildi'],
  Cleaning: ['Yangi', "Yo'lda", 'Jarayonda', 'Tayyor', 'Topshirildi'],
}

/** Statuses outside the main flow, and the step they belong to. */
const SIDE_STATUS: Record<string, string> = { 'Qayta tozalash': 'Jarayonda', Kechikmoqda: 'Jarayonda' }

export const CANCELLED = 'Bekor qilindi'

export const STATUS_BADGE: Record<string, string> = {
  Yangi: 'b-gray',
  Jarayonda: 'b-teal',
  'Qayta tozalash': 'b-red',
  Kechikmoqda: 'b-red',
  "Yo'lda": 'b-blue',
  Tayyor: 'b-green',
  Topshirildi: 'b-gray',
  [CANCELLED]: 'b-red',
}

/** Index of the order's status in its direction's flow (-1 if cancelled). */
export function stepIndex(o: Pick<Order, 'dir' | 'status'>) {
  return STATUS_FLOW[o.dir].indexOf(SIDE_STATUS[o.status] ?? o.status)
}

/** The next status in the flow, or null at the end / when cancelled. */
export function nextStatus(o: Pick<Order, 'dir' | 'status'>) {
  const flow = STATUS_FLOW[o.dir]
  const i = stepIndex(o)
  return i >= 0 && i < flow.length - 1 ? flow[i + 1] : null
}

export const isClosed = (o: Pick<Order, 'status'>) => o.status === 'Topshirildi' || o.status === CANCELLED

/** URL of the order's detail page: #1056 -> /buyurtmalar/1056 */
export const orderPath = (id: string) => `/buyurtmalar/${id.replace('#', '')}`

export const DIR_COLORS: Record<Direction, string> = {
  Gilam: '#0F7C8F',
  Ximchistka: '#7C4DDB',
  Cleaning: '#2F6FE4',
}

export { formatSum }

export const ORDERS: Order[] = [
  {
    id: '#1056',
    date: '20.12',
    client: 'Lola Saidova',
    phone: '+998 93 411 20 08',
    dir: 'Gilam',
    status: 'Yangi',
    badge: 'b-gray',
    due: '24.12',
    sum: 327600,
    rest: 327600,
  },
  {
    id: '#1051',
    date: '19.12',
    client: 'Lola Saidova',
    phone: '+998 93 411 20 08',
    dir: 'Gilam',
    status: 'Jarayonda',
    badge: 'b-teal',
    due: '23.12',
    sum: 180000,
    rest: 0,
  },
  {
    id: '#2045',
    date: '19.12',
    client: 'Nodira Usmonova',
    phone: '+998 90 755 31 14',
    dir: 'Cleaning',
    status: 'Yangi',
    badge: 'b-gray',
    due: '21.12',
    sum: 880000,
    rest: 680000,
  },
  {
    id: '#1024',
    date: '19.12',
    client: 'Azizbek Karimov',
    phone: '+998 90 123 45 67',
    dir: 'Ximchistka',
    status: 'Qayta tozalash',
    badge: 'b-red',
    due: '22.12',
    sum: 155000,
    rest: 105000,
  },
  {
    id: '#2039',
    date: '18.12',
    client: 'Bekzod Nurmatov',
    phone: '+998 97 220 18 40',
    dir: 'Cleaning',
    status: 'Kechikmoqda',
    badge: 'b-red',
    due: '19.12',
    sum: 1450000,
    rest: 450000,
  },
  {
    id: '#1046',
    date: '17.12',
    client: 'Sardor Aliyev',
    phone: '+998 99 870 02 33',
    dir: 'Gilam',
    status: "Yo'lda",
    badge: 'b-blue',
    due: '19.12',
    sum: 190000,
    rest: 190000,
  },
  {
    id: '#1039',
    date: '16.12',
    client: 'Gulnora Qodirova',
    phone: '+998 91 345 76 12',
    dir: 'Gilam',
    status: 'Tayyor',
    badge: 'b-green',
    due: '19.12',
    sum: 160000,
    rest: 60000,
  },
  {
    id: '#1019',
    date: '15.12',
    client: 'Kamola Yusupova',
    phone: '+998 94 618 55 90',
    dir: 'Ximchistka',
    status: 'Tayyor',
    badge: 'b-green',
    due: '18.12',
    sum: 65000,
    rest: 0,
  },
  {
    id: '#1012',
    date: '14.12',
    client: 'Javlon Ergashev',
    phone: '+998 90 902 61 77',
    dir: 'Ximchistka',
    status: 'Topshirildi',
    badge: 'b-gray',
    due: '17.12',
    sum: 240000,
    rest: 0,
  },
  {
    id: '#2031',
    date: '14.12',
    client: 'Ofis «Nur Invest»',
    phone: '+998 71 200 44 10',
    dir: 'Cleaning',
    status: 'Topshirildi',
    badge: 'b-gray',
    due: '15.12',
    sum: 2300000,
    rest: 0,
  },
]

/** Starting payments and history for an order created in the app. */
export function openingRecords(paid: number, method: PayMethod, note: string) {
  const at = new Date().toISOString()
  return {
    payments: paid > 0 ? [{ at, amount: paid, method }] : [],
    history: [
      { at, text: `Buyurtma qabul qilindi · ${note}` },
      ...(paid > 0 ? [{ at, text: `Avans qabul qilindi: ${formatSum(paid)} so'm · ${method}` }] : []),
    ],
  }
}

/* ---------- Sample payments ---------- */

/** A time relative to now: minutes ago today, or a set time some days back. */
const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()
const daysAgo = (days: number, hm: string) => {
  const d = new Date()
  d.setDate(d.getDate() - days)
  const [h, m] = hm.split(':').map(Number)
  d.setHours(h, m, 0, 0)
  return d.toISOString()
}

/** Payments of the sample orders; each adds up to the order's paid amount (sum - rest). */
export function samplePayments(): Record<string, Payment[]> {
  return {
    '#1051': [{ at: ago(18), amount: 180000, method: 'Naqd' }],
    '#1024': [{ at: ago(39), amount: 50000, method: 'Karta' }],
    '#2045': [{ at: ago(72), amount: 200000, method: 'Click' }],
    '#1019': [{ at: ago(150), amount: 65000, method: 'Naqd' }],
    '#1012': [{ at: ago(320), amount: 240000, method: 'Karta' }],
    '#2039': [{ at: daysAgo(1, '16:20'), amount: 1000000, method: 'Karta' }],
    '#1039': [{ at: daysAgo(2, '11:05'), amount: 100000, method: 'Naqd' }],
    '#2031': [{ at: daysAgo(6, '15:40'), amount: 2300000, method: 'Karta' }],
  }
}

/* ---------- Kassa expenses ---------- */

export const EXPENSE_KINDS = ['Kimyo vositalari', "Yoqilg'i", 'Ijara', 'Boshqa'] as const
export type ExpenseKind = (typeof EXPENSE_KINDS)[number]
export type Expense = {
  id: string
  at: string
  kind: ExpenseKind
  amount: number
  source: 'Naqd' | 'Karta'
  note: string
}

export function sampleExpenses(): Expense[] {
  return [
    { id: 'e2', at: ago(56), kind: 'Kimyo vositalari', amount: 240000, source: 'Naqd', note: "«Tozalik» do'koni" },
    { id: 'e1', at: ago(290), kind: "Yoqilg'i", amount: 80000, source: 'Naqd', note: 'Damas 01 A 123 BC' },
  ]
}
