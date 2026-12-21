export type Client = {
  name: string
  phone: string
  address: string
  orders: number
  debt: number
  telegram?: boolean
}

/** Sample clients taken from the design mockups. */
export const CLIENTS: Client[] = [
  {
    name: 'Lola Saidova',
    phone: '+998 93 411 20 08',
    address: "Mustaqillik ko'chasi, 8-uy, 15-xonadon",
    orders: 3,
    debt: 0,
  },
  {
    name: 'Azizbek Karimov',
    phone: '+998 90 123 45 67',
    address: 'Chilonzor 9-kvartal, 14-uy',
    orders: 7,
    debt: 0,
    telegram: true,
  },
  {
    name: 'Nodira Usmonova',
    phone: '+998 90 755 31 14',
    address: 'Yunusobod 4-kvartal, 12-uy, 45-xonadon',
    orders: 1,
    debt: 0,
  },
  { name: 'Bekzod Nurmatov', phone: '+998 97 220 18 40', address: 'Sergeli, 7-mavze, 21-uy', orders: 2, debt: 450000 },
  {
    name: 'Sardor Aliyev',
    phone: '+998 99 870 02 33',
    address: "Yakkasaroy, Shota Rustaveli ko'chasi, 40",
    orders: 4,
    debt: 190000,
  },
  {
    name: 'Gulnora Qodirova',
    phone: '+998 91 345 76 12',
    address: 'Mirzo Ulugbek, Buyuk Ipak Yoli, 112',
    orders: 5,
    debt: 60000,
  },
  {
    name: 'Kamola Yusupova',
    phone: '+998 94 618 55 90',
    address: 'Olmazor, Sebzor 18',
    orders: 6,
    debt: 0,
    telegram: true,
  },
  { name: 'Javlon Ergashev', phone: '+998 90 902 61 77', address: 'Shayxontohur, Navoiy 30', orders: 2, debt: 0 },
]

const digits = (s: string) => s.replace(/\D/g, '')

export function findClients(query: string): Client[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const d = digits(q)
  return CLIENTS.filter((c) => c.name.toLowerCase().includes(q) || (d.length >= 3 && digits(c.phone).includes(d)))
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || '?'
