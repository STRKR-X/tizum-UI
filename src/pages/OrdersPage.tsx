import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Plus, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Chip, ChipGroup, NewOrderButton } from '@/components/interactive'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DIR_COLORS, formatSum, orderPath, type Direction, type Order } from '@/data/orders'
import { useOrders } from '@/data/store'

const PAGE_SIZE = 5

const DIRS: ('Hammasi' | Direction)[] = ['Hammasi', 'Gilam', 'Ximchistka', 'Cleaning']

const STATUS_FILTERS: { key: string; test: (o: Order) => boolean }[] = [
  { key: 'Barchasi', test: () => true },
  { key: 'Yangi', test: (o) => o.status === 'Yangi' },
  { key: 'Jarayonda', test: (o) => ['Jarayonda', 'Qayta tozalash', 'Kechikmoqda', "Yo'lda"].includes(o.status) },
  { key: 'Tayyor', test: (o) => o.status === 'Tayyor' },
  { key: 'Qarzli', test: (o) => o.rest > 0 },
  { key: 'Kechikkan', test: (o) => o.status === 'Kechikmoqda' },
]

const digits = (s: string) => s.replace(/\D/g, '')

function matchesQuery(o: Order, q: string) {
  const query = q.trim().toLowerCase()
  if (!query) return true
  if (o.client.toLowerCase().includes(query) || o.id.toLowerCase().includes(query)) return true
  const d = digits(query)
  return d.length > 0 && (digits(o.phone).includes(d) || digits(o.id).includes(d))
}

export default function OrdersPage() {
  const { orders: ORDERS } = useOrders()
  const navigate = useNavigate()
  const [dir, setDir] = useState<string>('Hammasi')
  const [status, setStatus] = useState('Barchasi')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const byQuery = useMemo(() => ORDERS.filter((o) => matchesQuery(o, query)), [ORDERS, query])
  const byDir = useMemo(() => byQuery.filter((o) => dir === 'Hammasi' || o.dir === dir), [byQuery, dir])
  const statusTest = STATUS_FILTERS.find((s) => s.key === status)!.test
  const rows = byDir.filter(statusTest)

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const from = rows.length ? (current - 1) * PAGE_SIZE + 1 : 0
  const to = Math.min(current * PAGE_SIZE, rows.length)

  const reset =
    <T,>(fn: (v: T) => void) =>
    (v: T) => {
      fn(v)
      setPage(1)
    }

  return (
    <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-[34px] font-bold tracking-tight">Buyurtmalar</h1>
          <span className="text-[17px] text-muted-foreground">
            Barcha yo'nalishlar · {ORDERS.length} ta faol buyurtma
          </span>
        </div>
        <NewOrderButton>
          <Plus className="size-[18px]" strokeWidth={2} />
          Yangi buyurtma
        </NewOrderButton>
      </header>

      <Card className="gap-4 rounded-[18px] px-6 pt-6 pb-3 shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ChipGroup defaultOn={[dir]} onChange={(v) => reset(setDir)(v[0])} className="flex flex-wrap gap-2.5">
            {DIRS.map((d) => (
              <Chip key={d} value={d}>
                {d} · {d === 'Hammasi' ? byQuery.length : byQuery.filter((o) => o.dir === d).length}
              </Chip>
            ))}
          </ChipGroup>
          <div className="relative w-80 max-w-full">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.8}
            />
            <Input
              aria-label="Raqam, ism yoki telefon"
              placeholder="Raqam, ism yoki telefon"
              value={query}
              onChange={(e) => reset(setQuery)(e.target.value)}
              className="h-12 rounded-xl pl-11 text-base md:text-base"
            />
          </div>
        </div>

        <ChipGroup
          defaultOn={[status]}
          onChange={(v) => reset(setStatus)(v[0])}
          className="flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 text-[13px] font-medium text-muted-foreground">Holat:</span>
          {STATUS_FILTERS.map((s) => (
            <Chip key={s.key} value={s.key}>
              {s.key === 'Barchasi' ? s.key : `${s.key} · ${byDir.filter(s.test).length}`}
            </Chip>
          ))}
        </ChipGroup>

        <div className="-mx-6 px-3">
          <Table className="min-w-[880px] text-[15px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[11%] text-[13px] font-medium text-muted-foreground">Buyurtma</TableHead>
                <TableHead className="w-[22%] text-[13px] font-medium text-muted-foreground">Mijoz</TableHead>
                <TableHead className="w-[14%] text-[13px] font-medium text-muted-foreground">Yo'nalish</TableHead>
                <TableHead className="w-[15%] text-[13px] font-medium text-muted-foreground">Holat</TableHead>
                <TableHead className="w-[10%] text-[13px] font-medium text-muted-foreground">Muddat</TableHead>
                <TableHead className="w-[14%] text-right text-[13px] font-medium text-muted-foreground">
                  Summa
                </TableHead>
                <TableHead className="w-[14%] text-right text-[13px] font-medium text-muted-foreground">
                  Qoldiq
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((o) => (
                <TableRow
                  key={o.id}
                  className="cursor-pointer border-[#F0F1F3]"
                  onClick={(e) => {
                    if (!(e.target as HTMLElement).closest('a')) navigate(orderPath(o.id))
                  }}
                >
                  <TableCell className="px-3 py-3.5">
                    <Link to={orderPath(o.id)} className="font-semibold text-foreground hover:text-primary">
                      {o.id}
                    </Link>
                    <div className="text-sm text-muted-foreground">{o.date}</div>
                  </TableCell>
                  <TableCell className="px-3 py-3.5">
                    <div className="font-medium">{o.client}</div>
                    <div className="text-sm text-muted-foreground">{o.phone}</div>
                  </TableCell>
                  <TableCell className="px-3 py-3.5">
                    <span className="inline-flex items-center gap-2">
                      <span className="size-2 rounded-full" style={{ background: DIR_COLORS[o.dir] }} />
                      {o.dir}
                    </span>
                  </TableCell>
                  <TableCell className="px-3 py-3.5">
                    <StatusBadge tone={o.badge}>{o.status}</StatusBadge>
                  </TableCell>
                  <TableCell className="px-3 py-3.5">{o.due}</TableCell>
                  <TableCell className="px-3 py-3.5 text-right font-medium">{formatSum(o.sum)}</TableCell>
                  <TableCell
                    className={cn(
                      'px-3 py-3.5 text-right',
                      o.rest > 0 ? 'font-semibold text-destructive' : 'text-muted-foreground',
                    )}
                  >
                    {formatSum(o.rest)}
                  </TableCell>
                </TableRow>
              ))}
              {visible.length === 0 && (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={7} className="px-3 py-10 text-center text-muted-foreground">
                    Hech narsa topilmadi. Filtr yoki qidiruvni o'zgartiring.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between border-t border-[#F0F1F3] pt-3 text-[15px]">
          <span className="text-muted-foreground">
            {from}–{to} / {rows.length}
          </span>
          <nav aria-label="Sahifalar" className="flex gap-1.5">
            <Button
              variant="outline"
              size="icon"
              aria-label="Oldingi"
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft className="size-[18px]" />
            </Button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                variant="outline"
                size="icon"
                aria-current={p === current ? 'page' : undefined}
                className={cn(
                  p === current &&
                    'border-brand-ring bg-accent text-accent-foreground hover:border-brand-ring hover:bg-accent',
                )}
                onClick={() => setPage(p)}
              >
                {p}
              </Button>
            ))}
            <Button
              variant="outline"
              size="icon"
              aria-label="Keyingi"
              disabled={current === pages}
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight className="size-[18px]" />
            </Button>
          </nav>
        </div>
      </Card>
    </main>
  )
}
