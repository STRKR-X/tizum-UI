export const formatSum = (n: number) =>
  Math.round(n)
    .toLocaleString('ru-RU')
    .replace(/\u00a0/g, ' ')

/** "3,5" / "3.5" -> 3.5; anything unparsable -> 0 */
export const parseDec = (s: string) => {
  const n = parseFloat(s.replace(',', '.').replace(/[^\d.]/g, ''))
  return Number.isFinite(n) ? n : 0
}

export const formatDec = (n: number) => (Math.round(n * 10) / 10).toString().replace('.', ',')

export const parseMoney = (s: string) => Number(s.replace(/\D/g, '')) || 0

const WEEKDAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba']

export const addDays = (d: Date, days: number) => {
  const r = new Date(d)
  r.setDate(r.getDate() + days)
  return r
}

const pad = (n: number) => String(n).padStart(2, '0')
export const ddmm = (d: Date) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`
export const ddmmyyyy = (d: Date) => `${ddmm(d)}.${d.getFullYear()}`
export const weekday = (d: Date) => WEEKDAYS[d.getDay()]
/** value for <input type="date"> */
export const toInputDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const fromInputDate = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return y ? new Date(y, m - 1, d) : new Date()
}

/** ISO timestamp -> "21.12 · 14:05" */
export const stamp = (iso: string) => {
  const d = new Date(iso)
  return `${ddmm(d)} · ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

const MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentabr',
  'oktabr',
  'noyabr',
  'dekabr',
]

/** "Shanba, 21-dekabr" */
export const longDate = (d: Date) => `${weekday(d)}, ${d.getDate()}-${MONTHS[d.getMonth()]}`

/** "14:52" */
export const hhmm = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

/** "dd.mm" of an order -> the date with that day and month nearest to now (no year is stored). */
export const parseDdmm = (s: string, now = new Date()) => {
  const [d, m] = s.split('.').map(Number)
  const candidates = [-1, 0, 1].map((dy) => new Date(now.getFullYear() + dy, (m || 1) - 1, d || 1))
  return candidates.reduce((best, c) =>
    Math.abs(c.getTime() - now.getTime()) < Math.abs(best.getTime() - now.getTime()) ? c : best,
  )
}
