export type Direction = "Gilam" | "Ximchistka" | "Cleaning"

export type Order = {
  id: string
  date: string
  client: string
  phone: string
  dir: Direction
  status: string
  badge: string
  due: string
  sum: number
  rest: number
}

export const DIR_COLORS: Record<Direction, string> = {
  Gilam: "#0F7C8F",
  Ximchistka: "#7C4DDB",
  Cleaning: "#2F6FE4",
}

export { formatSum } from '../lib/format'

export const ORDERS: Order[] = [
  {
    "id": "#1056",
    "date": "20.12",
    "client": "Lola Saidova",
    "phone": "+998 93 411 20 08",
    "dir": "Gilam",
    "status": "Yangi",
    "badge": "b-gray",
    "due": "24.12",
    "sum": 327600,
    "rest": 327600
  },
  {
    "id": "#1051",
    "date": "19.12",
    "client": "Lola Saidova",
    "phone": "+998 93 411 20 08",
    "dir": "Gilam",
    "status": "Jarayonda",
    "badge": "b-teal",
    "due": "23.12",
    "sum": 180000,
    "rest": 0
  },
  {
    "id": "#2045",
    "date": "19.12",
    "client": "Nodira Usmonova",
    "phone": "+998 90 755 31 14",
    "dir": "Cleaning",
    "status": "Yangi",
    "badge": "b-gray",
    "due": "21.12",
    "sum": 880000,
    "rest": 680000
  },
  {
    "id": "#1024",
    "date": "19.12",
    "client": "Azizbek Karimov",
    "phone": "+998 90 123 45 67",
    "dir": "Ximchistka",
    "status": "Qayta tozalash",
    "badge": "b-red",
    "due": "22.12",
    "sum": 155000,
    "rest": 105000
  },
  {
    "id": "#2039",
    "date": "18.12",
    "client": "Bekzod Nurmatov",
    "phone": "+998 97 220 18 40",
    "dir": "Cleaning",
    "status": "Kechikmoqda",
    "badge": "b-red",
    "due": "19.12",
    "sum": 1450000,
    "rest": 450000
  },
  {
    "id": "#1046",
    "date": "17.12",
    "client": "Sardor Aliyev",
    "phone": "+998 99 870 02 33",
    "dir": "Gilam",
    "status": "Yo'lda",
    "badge": "b-blue",
    "due": "19.12",
    "sum": 190000,
    "rest": 190000
  },
  {
    "id": "#1039",
    "date": "16.12",
    "client": "Gulnora Qodirova",
    "phone": "+998 91 345 76 12",
    "dir": "Gilam",
    "status": "Tayyor",
    "badge": "b-green",
    "due": "19.12",
    "sum": 160000,
    "rest": 60000
  },
  {
    "id": "#1019",
    "date": "15.12",
    "client": "Kamola Yusupova",
    "phone": "+998 94 618 55 90",
    "dir": "Ximchistka",
    "status": "Tayyor",
    "badge": "b-green",
    "due": "18.12",
    "sum": 65000,
    "rest": 0
  },
  {
    "id": "#1012",
    "date": "14.12",
    "client": "Javlon Ergashev",
    "phone": "+998 90 902 61 77",
    "dir": "Ximchistka",
    "status": "Topshirildi",
    "badge": "b-gray",
    "due": "17.12",
    "sum": 240000,
    "rest": 0
  },
  {
    "id": "#2031",
    "date": "14.12",
    "client": "Ofis «Nur Invest»",
    "phone": "+998 71 200 44 10",
    "dir": "Cleaning",
    "status": "Topshirildi",
    "badge": "b-gray",
    "due": "15.12",
    "sum": 2300000,
    "rest": 0
  }
]
