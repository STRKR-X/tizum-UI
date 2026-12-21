/** A client in the directory. Order counts, totals and debt are computed from orders (see stats.ts). */
export type Client = {
  name: string
  phone: string
  address: string
  telegram?: boolean
}

/** Sample clients taken from the design mockups. */
export const CLIENTS: Client[] = [
  {
    name: 'Lola Saidova',
    phone: '+998 93 411 20 08',
    address: "Mustaqillik ko'chasi, 8-uy, 15-xonadon",
  },
  {
    name: 'Azizbek Karimov',
    phone: '+998 90 123 45 67',
    address: 'Chilonzor 9-kvartal, 14-uy',
    telegram: true,
  },
  {
    name: 'Nodira Usmonova',
    phone: '+998 90 755 31 14',
    address: 'Yunusobod 4-kvartal, 12-uy, 45-xonadon',
  },
  { name: 'Bekzod Nurmatov', phone: '+998 97 220 18 40', address: 'Sergeli, 7-mavze, 21-uy' },
  {
    name: 'Sardor Aliyev',
    phone: '+998 99 870 02 33',
    address: "Yakkasaroy, Shota Rustaveli ko'chasi, 40",
  },
  {
    name: 'Gulnora Qodirova',
    phone: '+998 91 345 76 12',
    address: 'Mirzo Ulugbek, Buyuk Ipak Yoli, 112',
  },
  {
    name: 'Kamola Yusupova',
    phone: '+998 94 618 55 90',
    address: 'Olmazor, Sebzor 18',
    telegram: true,
  },
  { name: 'Javlon Ergashev', phone: '+998 90 902 61 77', address: 'Shayxontohur, Navoiy 30' },
]

const digits = (s: string) => s.replace(/\D/g, '')

/** Phones are compared by their last 9 digits, so "+998 90 …" and "90 …" match. */
export const phoneKey = (phone: string) => digits(phone).slice(-9)

export function matchesClient(c: { name: string; phone: string }, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const d = digits(q)
  return c.name.toLowerCase().includes(q) || (d.length >= 3 && digits(c.phone).includes(d))
}

export function findClients(clients: Client[], query: string): Client[] {
  return query.trim() ? clients.filter((c) => matchesClient(c, query)) : []
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || '?'
