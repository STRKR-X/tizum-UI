/**
 * Figures for the Dashboard and Kassa, computed from orders and expenses.
 * Pure functions: pass `now` in so a page computes everything for one moment.
 */
import { addDays, formatSum, parseDdmm, startOfDay } from '@/lib/format'
import { phoneKey, type Client } from './clients'
import { CANCELLED, isClosed, type Direction, type Expense, type Order, type PayMethod } from './orders'

export const DIRECTIONS: Direction[] = ['Gilam', 'Ximchistka', 'Cleaning']

export type Period = 'day' | 'week' | 'month'
export const PERIOD_DAYS: Record<Period, number> = { day: 1, week: 7, month: 30 }

export type Range = { from: Date; to: Date }

/** The period ending today, and the same-length period before it. */
export function periodRanges(period: Period, now: Date): { current: Range; previous: Range } {
  const to = addDays(startOfDay(now), 1)
  const from = addDays(to, -PERIOD_DAYS[period])
  return { current: { from, to }, previous: { from: addDays(from, -PERIOD_DAYS[period]), to: from } }
}

const inRange = (d: Date, r: Range) => d >= r.from && d < r.to

/* ---------- Payments ---------- */

export type PaymentRow = { at: Date; amount: number; method: PayMethod; order: Order }

export function allPayments(orders: Order[]): PaymentRow[] {
  return orders
    .flatMap((order) =>
      (order.payments ?? []).map((p) => ({ at: new Date(p.at), amount: p.amount, method: p.method, order })),
    )
    .sort((a, b) => b.at.getTime() - a.at.getTime())
}

export const sum = (rows: { amount: number }[]) => rows.reduce((s, r) => s + r.amount, 0)

export const paymentsIn = (rows: PaymentRow[], r: Range) => rows.filter((p) => inRange(p.at, r))

/** Percent change, or null when there is nothing to compare with. */
export const change = (current: number, previous: number) =>
  previous > 0 ? Math.round(((current - previous) / previous) * 100) : null

/* ---------- Orders ---------- */

/** When the order was taken: its history if it has one, else its dd.mm date. */
export function createdAt(o: Order, now: Date) {
  const entry = o.history?.find((e) => e.text.startsWith('Buyurtma qabul qilindi'))
  return entry ? new Date(entry.at) : parseDdmm(o.date, now)
}

export const ordersIn = (orders: Order[], r: Range, now: Date) => orders.filter((o) => inRange(createdAt(o, now), r))

const IN_WORK = ['Jarayonda', 'Qayta tozalash', 'Kechikmoqda']
export const isInWork = (o: Order) => IN_WORK.includes(o.status)

/** When the order became ready: its history if it has one, else its due date. */
export function readySince(o: Order, now: Date) {
  const entry = [...(o.history ?? [])].reverse().find((e) => e.text.includes('→ Tayyor'))
  return entry ? new Date(entry.at) : parseDdmm(o.due, now)
}

export const READY_WAIT_DAYS = 3

/** Ready orders not picked up, and how many of them wait longer than READY_WAIT_DAYS. */
export function readyWaiting(orders: Order[], now: Date) {
  const ready = orders.filter((o) => o.status === 'Tayyor')
  const limit = addDays(startOfDay(now), -READY_WAIT_DAYS)
  return { ready, stale: ready.filter((o) => readySince(o, now) < limit) }
}

export function debts(orders: Order[]) {
  const open = orders.filter((o) => o.rest > 0 && o.status !== CANCELLED)
  return {
    total: sum(open.map((o) => ({ amount: o.rest }))),
    clients: new Set(open.map((o) => o.phone)).size,
    orders: open,
  }
}

/* ---------- Attention list ---------- */

export type Alert = {
  tone: 'red' | 'amber'
  title: string
  detail: string
  order?: Order
  link?: { to: string; label: string }
}

export function attention(orders: Order[], now: Date): Alert[] {
  const today = startOfDay(now)
  const red: Alert[] = []
  const amber: Alert[] = []
  for (const o of orders) {
    if (isClosed(o)) continue
    const due = parseDdmm(o.due, now)
    if (o.status === 'Qayta tozalash') {
      red.push({ tone: 'red', title: `${o.id} · qayta tozalashga qaytdi`, detail: `${o.dir} · ${o.client}`, order: o })
    } else if (o.status === 'Kechikmoqda') {
      red.push({ tone: 'red', title: `${o.id} · kechikmoqda`, detail: `${o.dir} · ${o.client}`, order: o })
    } else if (o.status !== 'Tayyor' && due < today) {
      red.push({ tone: 'red', title: `${o.id} · muddati o'tdi (${o.due})`, detail: `${o.dir} · ${o.status}`, order: o })
    } else if (o.status !== 'Tayyor' && due.getTime() === today.getTime()) {
      amber.push({
        tone: 'amber',
        title: `${o.id} · muddati bugun tugaydi`,
        detail: `${o.dir} · ${o.status}`,
        order: o,
      })
    }
  }
  const { stale } = readyWaiting(orders, now)
  for (const o of stale) {
    amber.push({
      tone: 'amber',
      title: `${o.id} · tayyor, olib ketilmagan`,
      detail: `${o.dir} · ${o.client} · ${o.phone}`,
      order: o,
    })
  }
  const handedOver = orders.filter((o) => o.status === 'Topshirildi' && o.rest > 0)
  if (handedOver.length) {
    amber.push({
      tone: 'amber',
      title: `${handedOver.length} ta topshirilgan buyurtmada qarz`,
      detail: `Jami ${formatSum(sum(handedOver.map((o) => ({ amount: o.rest }))))} so'm`,
      link: { to: '/sms', label: 'Eslatma yuborish' },
    })
  }
  return [...red, ...amber]
}

/* ---------- Kassa ---------- */

export type KassaKind = 'Kirim' | 'Chiqim' | 'Qarzga'
export type KassaRow = {
  key: string
  at: Date
  kind: KassaKind
  text: string
  method: string
  amount: number
  order?: Order
}

/** Today's cash operations: payments in, expenses out, and orders handed over on credit. */
export function kassaRows(orders: Order[], expenses: Expense[], r: Range): KassaRow[] {
  const rows: KassaRow[] = []
  for (const p of paymentsIn(allPayments(orders), r)) {
    rows.push({
      key: `p${p.order.id}${p.at.getTime()}`,
      at: p.at,
      kind: 'Kirim',
      text: `${p.order.id} · ${p.order.client}`,
      method: p.method,
      amount: p.amount,
      order: p.order,
    })
  }
  for (const e of expenses) {
    const at = new Date(e.at)
    if (inRange(at, r)) {
      rows.push({
        key: e.id,
        at,
        kind: 'Chiqim',
        text: [e.kind, e.note].filter(Boolean).join(' · '),
        method: e.source,
        amount: e.amount,
      })
    }
  }
  for (const o of orders) {
    for (const h of o.history ?? []) {
      const at = new Date(h.at)
      const m = h.text.match(/→ Topshirildi · qarz ([\d ]+) so'm/)
      if (m && inRange(at, r)) {
        rows.push({
          key: `d${o.id}${h.at}`,
          at,
          kind: 'Qarzga',
          text: `${o.id} · ${o.client}`,
          method: '—',
          amount: Number(m[1].replace(/\D/g, '')),
          order: o,
        })
      }
    }
  }
  return rows.sort((a, b) => b.at.getTime() - a.at.getTime())
}

export function kassaTotals(rows: KassaRow[], opening = 0) {
  const pick = (kind: KassaKind, method?: (m: string) => boolean) =>
    rows.filter((r) => r.kind === kind && (!method || method(r.method)))
  const cash = pick('Kirim', (m) => m === 'Naqd')
  const card = pick('Kirim', (m) => m !== 'Naqd')
  const credit = pick('Qarzga')
  const out = pick('Chiqim')
  const cashOut = pick('Chiqim', (m) => m === 'Naqd')
  return {
    cash: { amount: sum(cash), count: cash.length },
    card: { amount: sum(card), count: card.length },
    credit: { amount: sum(credit), count: credit.length },
    out: { amount: sum(out), count: out.length },
    opening,
    inDrawer: opening + sum(cash) - sum(cashOut),
  }
}

/* ---------- Clients ---------- */

export type ClientRow = Client & {
  key: string
  orders: Order[]
  dirs: Direction[]
  total: number
  debt: number
  open: number
  last: Date | null
  first: Date | null
}

export const REGULAR_MIN_ORDERS = 2

/** Every client in the directory or in an order, with figures from their orders; latest order first. */
export function clientRows(clients: Client[], orders: Order[], now: Date): ClientRow[] {
  const byKey = new Map<string, Client>()
  for (const c of clients) byKey.set(phoneKey(c.phone), c)
  for (const o of orders) {
    const key = phoneKey(o.phone)
    if (!byKey.has(key)) byKey.set(key, { name: o.client, phone: o.phone, address: o.address ?? '' })
  }
  const rows = [...byKey.entries()].map(([key, c]): ClientRow => {
    const own = orders
      .filter((o) => phoneKey(o.phone) === key)
      .sort((a, b) => createdAt(b, now).getTime() - createdAt(a, now).getTime())
    const live = own.filter((o) => o.status !== CANCELLED)
    const dates = own.map((o) => createdAt(o, now))
    return {
      ...c,
      address: c.address || own.find((o) => o.address)?.address || '',
      key,
      orders: own,
      dirs: DIRECTIONS.filter((d) => own.some((o) => o.dir === d)),
      total: sum(live.map((o) => ({ amount: o.sum }))),
      debt: sum(live.map((o) => ({ amount: o.rest }))),
      open: own.filter((o) => !isClosed(o)).length,
      last: dates[0] ?? null,
      first: dates.at(-1) ?? null,
    }
  })
  return rows.sort((a, b) => (b.last?.getTime() ?? 0) - (a.last?.getTime() ?? 0))
}
