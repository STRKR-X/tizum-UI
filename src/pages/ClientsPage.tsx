import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Plus, Search, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/Avatar'
import { ChipSelect, FieldError, TextField } from '@/components/form'
import { NewOrderButton, useToast } from '@/components/interactive'
import { StatusBadge } from '@/components/StatusBadge'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { matchesClient, phoneKey } from '@/data/clients'
import { DIR_COLORS, formatSum, orderPath } from '@/data/orders'
import { clientRows, REGULAR_MIN_ORDERS, type ClientRow } from '@/data/stats'
import { useOrders } from '@/data/store'
import { ddmm } from '@/lib/format'

type Filter = 'Hammasi' | 'Qarzdorlar' | 'Faol' | 'Doimiy'

const FILTER_TEST: Record<Filter, (c: ClientRow) => boolean> = {
  Hammasi: () => true,
  Qarzdorlar: (c) => c.debt > 0,
  Faol: (c) => c.open > 0,
  Doimiy: (c) => c.orders.length >= REGULAR_MIN_ORDERS,
}

/** Compact money for the small stat tiles: "754 800" -> "755 ming", "2 300 000" -> "2,3 mln". */
const short = (n: number) =>
  n >= 1_000_000
    ? `${(Math.round(n / 100_000) / 10).toString().replace('.', ',')} mln`
    : n >= 10_000
      ? `${Math.round(n / 1000)} ming`
      : formatSum(n)

const cell = 'border-b border-[#F0F1F3] px-3 py-3.5 align-middle'

export default function ClientsPage() {
  const { clients, orders } = useOrders()
  const [filter, setFilter] = useState<Filter>('Hammasi')
  const [query, setQuery] = useState('')
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const [addOpen, setAddOpen] = useState(false)

  const rows = useMemo(() => clientRows(clients, orders, new Date()), [clients, orders])
  const counts = Object.fromEntries(
    (Object.keys(FILTER_TEST) as Filter[]).map((f) => [f, rows.filter(FILTER_TEST[f]).length]),
  ) as Record<Filter, number>
  const shown = rows.filter((c) => FILTER_TEST[filter](c) && matchesClient(c, query))
  const selected = rows.find((c) => c.key === selectedKey) ?? shown[0] ?? null

  return (
    <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-[34px] font-bold tracking-[-0.01em]">Mijozlar</h1>
          <span className="text-[17px] text-muted-foreground">
            {rows.length} ta mijoz · {counts.Qarzdorlar} tasida qarz bor
          </span>
        </div>
        <Button size="lg" onClick={() => setAddOpen(true)}>
          <Plus className="size-[18px]" />
          Yangi mijoz
        </Button>
      </header>

      <div className="flex flex-wrap items-start gap-6">
        <section className="flex min-w-0 flex-[999_1_560px] flex-col gap-4 rounded-[18px] border bg-white p-6 pb-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ChipSelect
              options={Object.keys(FILTER_TEST) as Filter[]}
              value={filter}
              onChange={setFilter}
              render={(f) => (f === 'Hammasi' ? f : `${f} · ${counts[f]}`)}
            />
            <label className="relative w-70 max-w-full">
              <span className="sr-only">Ism yoki telefon</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ism yoki telefon"
                className="h-12 rounded-xl pl-11 text-base shadow-none md:text-base"
              />
            </label>
          </div>
          <div className="-mx-6 overflow-x-auto">
            <table className="w-full min-w-[620px] border-separate border-spacing-0 text-[15px]">
              <thead>
                <tr className="[&>th]:border-b [&>th]:border-[#F0F1F3] [&>th]:px-3 [&>th]:py-3.5 [&>th]:text-left [&>th]:text-[13px] [&>th]:font-medium [&>th]:text-muted-foreground">
                  <th scope="col" className="w-[42%] !pl-6">
                    Mijoz
                  </th>
                  <th scope="col" className="w-[14%]">
                    Yo'nalish
                  </th>
                  <th scope="col" className="w-[13%]">
                    Buyurtma
                  </th>
                  <th scope="col" className="w-[13%]">
                    Oxirgi
                  </th>
                  <th scope="col" className="w-[18%] !pr-6 !text-right">
                    Balans
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.map((c) => {
                  const isSel = c.key === selected?.key
                  return (
                    <tr
                      key={c.key}
                      aria-selected={isSel}
                      onClick={() => setSelectedKey(c.key)}
                      className={cn(
                        'cursor-pointer transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0',
                        isSel && 'bg-[#F3FAFB] hover:bg-[#F3FAFB]',
                      )}
                    >
                      <th scope="row" className={cn(cell, 'pl-6 text-left font-normal')}>
                        <button
                          type="button"
                          onClick={() => setSelectedKey(c.key)}
                          className="flex cursor-pointer items-center gap-3 rounded-lg text-left"
                        >
                          <Avatar name={c.name} />
                          <span>
                            <span className="block font-semibold">{c.name}</span>
                            <span className="block text-[14px] text-muted-foreground">{c.phone}</span>
                          </span>
                        </button>
                      </th>
                      <td className={cell}>
                        {c.dirs.map((d) => (
                          <span
                            key={d}
                            title={d}
                            aria-label={d}
                            className="mr-1 inline-block size-2 rounded-full"
                            style={{ background: DIR_COLORS[d] }}
                          />
                        ))}
                      </td>
                      <td className={cell}>{c.orders.length}</td>
                      <td className={cell}>{c.last ? ddmm(c.last) : '—'}</td>
                      <td
                        className={cn(
                          cell,
                          'pr-6 text-right',
                          c.debt > 0 ? 'font-semibold text-destructive' : 'text-[#9CA3AF]',
                        )}
                      >
                        {c.debt > 0 ? `−${formatSum(c.debt)}` : '0'}
                      </td>
                    </tr>
                  )
                })}
                {shown.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-muted-foreground">
                      Mijoz topilmadi
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
          {selected ? <ClientCard client={selected} /> : null}
        </aside>
      </div>

      <AddClientDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onAdded={(key) => {
          setFilter('Hammasi')
          setQuery('')
          setSelectedKey(key)
        }}
      />
    </main>
  )
}

/* ---------- Selected client ---------- */

function ClientCard({ client: c }: { client: ClientRow }) {
  const toast = useToast()
  return (
    <>
      <section className="flex flex-col gap-4 rounded-[18px] border bg-white p-6" aria-label={c.name}>
        <div className="flex items-center gap-3.5">
          <Avatar name={c.name} className="size-14 text-base" />
          <div className="flex flex-col gap-0.5">
            <span className="text-[20px] font-bold">{c.name}</span>
            <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="text-[15px] text-muted-foreground">
              {c.phone}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {c.telegram && <Badge variant="brand">Telegram ulangan</Badge>}
          {c.first && <Badge variant="muted">{ddmm(c.first)} dan mijoz</Badge>}
          {c.open > 0 && <Badge variant="info">{c.open} ta faol buyurtma</Badge>}
        </div>
        {c.address && (
          <span className="flex items-start gap-2 text-[15px]">
            <MapPin className="mt-0.5 size-[18px] shrink-0 text-muted-foreground" />
            {c.address}
          </span>
        )}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border px-3.5 py-3">
            <div className="text-[13px] font-medium text-muted-foreground">Soni</div>
            <div className="mt-[3px] text-[18px] font-medium">{c.orders.length}</div>
          </div>
          <div className="rounded-xl border px-3.5 py-3">
            <div className="text-[13px] font-medium text-muted-foreground">Jami</div>
            <div className="mt-[3px] text-[18px] font-medium whitespace-nowrap" title={`${formatSum(c.total)} so'm`}>
              {short(c.total)}
            </div>
          </div>
          <div
            className={cn(
              'rounded-xl border px-3.5 py-3',
              c.debt > 0 && 'border-[#F5C2C2] bg-[#FEF6F6] text-destructive',
            )}
          >
            <div className={cn('text-[13px] font-medium', c.debt > 0 ? 'text-destructive' : 'text-muted-foreground')}>
              Qarz
            </div>
            <div className="mt-[3px] text-[18px] font-medium whitespace-nowrap" title={`${formatSum(c.debt)} so'm`}>
              {short(c.debt)}
            </div>
          </div>
        </div>
        {c.debt > 0 && (
          <Button size="lg" onClick={() => toast(`${c.name}ga qarz eslatmasi yuborildi: ${formatSum(c.debt)} so'm`)}>
            <Send className="size-[18px]" />
            Qarz eslatmasi yuborish
          </Button>
        )}
        <NewOrderButton variant={c.debt > 0 ? 'outline' : 'default'}>
          <Plus className="size-[18px]" />
          Yangi buyurtma
        </NewOrderButton>
      </section>

      <section className="flex flex-col gap-1.5 rounded-[18px] border bg-white p-6">
        <h2 className="text-[18px] font-semibold">So'nggi buyurtmalar</h2>
        {c.orders.length === 0 ? (
          <span className="py-3 text-[15px] text-muted-foreground">Hali buyurtma yo'q</span>
        ) : (
          <ul>
            {c.orders.slice(0, 6).map((o) => (
              <li
                key={o.id}
                className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0"
              >
                <span>
                  <Link to={orderPath(o.id)} className="font-semibold text-foreground hover:text-primary">
                    {o.id}
                  </Link>{' '}
                  · {o.dir}
                  {o.items?.length ? ` · ${o.items.length} ta` : ''} · {formatSum(o.sum)}
                </span>
                <StatusBadge tone={o.badge}>{o.status}</StatusBadge>
              </li>
            ))}
          </ul>
        )}
        {c.orders.length > 6 && (
          <span className="text-[14px] text-muted-foreground">Yana {c.orders.length - 6} ta buyurtma</span>
        )}
      </section>
    </>
  )
}

/* ---------- New client ---------- */

function AddClientDialog({
  open,
  onOpenChange,
  onAdded,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  onAdded: (key: string) => void
}) {
  const toast = useToast()
  const { addClient } = useOrders()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')

  const close = (v: boolean) => {
    onOpenChange(v)
    if (!v) {
      setName('')
      setPhone('')
      setAddress('')
      setError('')
    }
  }

  const save = () => {
    if (!name.trim()) return setError('Ism familiyani kiriting')
    if (phone.replace(/\D/g, '').length < 9) return setError("Telefon raqamini to'liq kiriting")
    if (!addClient({ name: name.trim(), phone: phone.trim(), address: address.trim() }))
      return setError('Bu telefon raqamli mijoz allaqachon bor')
    toast(`Mijoz qo'shildi: ${name.trim()}`)
    onAdded(phoneKey(phone))
    close(false)
  }

  return (
    <AlertDialog open={open} onOpenChange={close}>
      <AlertDialogContent className="rounded-[20px] p-7 sm:max-w-[480px]">
        <AlertDialogHeader className="text-left sm:text-left">
          <AlertDialogTitle className="text-[22px] font-bold">Yangi mijoz</AlertDialogTitle>
          <AlertDialogDescription className="text-base">
            Mijoz buyurtma formasidagi qidiruvda ham ko'rinadi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <form
          className="flex flex-col gap-3.5"
          onSubmit={(e) => {
            e.preventDefault()
            save()
          }}
        >
          <TextField
            label="Ism familiya"
            autoFocus
            value={name}
            onChange={setName}
            placeholder="Masalan, Dilshod Rahimov"
          />
          <TextField
            label="Telefon"
            inputMode="tel"
            value={phone}
            onChange={setPhone}
            placeholder="+998 90 000 00 00"
          />
          <TextField
            label="Manzil (ixtiyoriy)"
            value={address}
            onChange={setAddress}
            placeholder="Ko'cha, uy, xonadon"
          />
          {error && <FieldError>{error}</FieldError>}
          <AlertDialogFooter className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-2">
            <AlertDialogCancel size="lg" type="button">
              Bekor qilish
            </AlertDialogCancel>
            <Button size="lg" type="submit">
              Saqlash
            </Button>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  )
}
