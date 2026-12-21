import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ChipSelect, FieldError, MoneyField } from '@/components/form'
import { useToast } from '@/components/interactive'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { EXPENSE_KINDS, formatSum, orderPath, type ExpenseKind } from '@/data/orders'
import { kassaRows, kassaTotals, periodRanges, type KassaKind } from '@/data/stats'
import { useOrders } from '@/data/store'
import { hhmm } from '@/lib/format'

const FILTERS = ['Hammasi', 'Kirim', 'Chiqim', 'Qarzga'] as const
type Filter = (typeof FILTERS)[number]

const KIND_TONE: Record<KassaKind, string> = { Kirim: 'b-green', Chiqim: 'b-red', Qarzga: 'b-amber' }
const AMOUNT_CLASS: Record<KassaKind, string> = {
  Kirim: 'text-[#18794E]',
  Chiqim: 'text-destructive',
  Qarzga: 'text-[#A15C07]',
}
const SIGN: Record<KassaKind, string> = { Kirim: '+', Chiqim: '−', Qarzga: '' }

const SOURCES = ['Naqd kassa', 'Karta'] as const

/** Cash in the drawer when the shift opened. Fixed until shifts are stored. */
const OPENING_CASH = 500000

export default function KassaPage() {
  const toast = useToast()
  const { orders, expenses } = useOrders()
  const [filter, setFilter] = useState<Filter>('Hammasi')

  const { rows, totals } = useMemo(() => {
    const rows = kassaRows(orders, expenses, periodRanges('day', new Date()).current)
    return { rows, totals: kassaTotals(rows, OPENING_CASH) }
  }, [orders, expenses])

  const shown = filter === 'Hammasi' ? rows : rows.filter((r) => r.kind === filter)

  const kpis = [
    { label: 'Naqd tushum', value: formatSum(totals.cash.amount), note: `${totals.cash.count} ta to'lov` },
    { label: "Karta / o'tkazma", value: formatSum(totals.card.amount), note: `${totals.card.count} ta to'lov` },
    {
      label: 'Qarzga berildi',
      value: formatSum(totals.credit.amount),
      note: `${totals.credit.count} ta buyurtma`,
      className: 'text-[#A15C07]',
    },
    {
      label: 'Chiqim',
      value: (totals.out.amount ? '−' : '') + formatSum(totals.out.amount),
      note: `${totals.out.count} ta yozuv`,
      className: 'text-destructive',
    },
  ]

  return (
    <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-[34px] font-bold tracking-[-0.01em]">Kassa</h1>
          <span className="text-[17px] text-muted-foreground">Bugungi smena · Madina Aliyeva</span>
        </div>
        <Button
          variant="outline"
          size="lg"
          onClick={() => toast(`Smena yopildi · kassada ${formatSum(totals.inDrawer)} so'm naqd · hisobot yuborildi`)}
        >
          <Clock className="size-[18px]" />
          Smenani yopish
        </Button>
      </header>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        {kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-2 rounded-[18px] border bg-white p-5">
            <span className="text-[14px] font-medium text-muted-foreground">{k.label}</span>
            <span className={cn('text-[24px] font-bold tracking-[-0.01em] text-foreground', k.className)}>
              {k.value}
            </span>
            <span className="text-[14px] text-muted-foreground">{k.note}</span>
          </div>
        ))}
        <div className="flex flex-col gap-2 rounded-[18px] border border-[#BFE3E9] bg-[#F3FAFB] p-5">
          <span className="text-[14px] font-medium text-primary">Kassadagi naqd</span>
          <span className="text-[24px] font-bold tracking-[-0.01em]">{formatSum(totals.inDrawer)}</span>
          <span className="text-[14px] text-muted-foreground">Ochilishda: {formatSum(totals.opening)}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <section className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5 rounded-[18px] border bg-white p-6 pb-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[20px] font-semibold">Operatsiyalar</h2>
            <ChipSelect options={FILTERS} value={filter} onChange={setFilter} />
          </div>
          <div className="-mx-6 overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-[15px]">
              <thead>
                <tr className="[&>th]:border-b [&>th]:border-[#F0F1F3] [&>th]:px-3 [&>th]:py-3.5 [&>th]:text-left [&>th]:text-[13px] [&>th]:font-medium [&>th]:text-muted-foreground">
                  <th scope="col" className="w-[10%] !pl-6">
                    Vaqt
                  </th>
                  <th scope="col" className="w-[13%]">
                    Turi
                  </th>
                  <th scope="col" className="w-[45%]">
                    Izoh
                  </th>
                  <th scope="col" className="w-[12%]">
                    Usul
                  </th>
                  <th scope="col" className="w-[20%] !pr-6 !text-right">
                    Summa
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => (
                  <tr
                    key={r.key}
                    className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0 [&>*]:border-b [&>*]:border-[#F0F1F3] [&>*]:px-3 [&>*]:py-3.5"
                  >
                    <td className="!pl-6 text-muted-foreground">{hhmm(r.at)}</td>
                    <td>
                      <StatusBadge tone={KIND_TONE[r.kind]}>{r.kind}</StatusBadge>
                    </td>
                    <th scope="row" className="text-left font-normal">
                      {r.order ? (
                        <>
                          <Link to={orderPath(r.order.id)} className="text-foreground hover:text-primary">
                            {r.order.id}
                          </Link>{' '}
                          · {r.order.client}
                        </>
                      ) : (
                        r.text
                      )}
                    </th>
                    <td>{r.method}</td>
                    <td className={cn('!pr-6 text-right font-semibold', AMOUNT_CLASS[r.kind])}>
                      {SIGN[r.kind]}
                      {formatSum(r.amount)}
                    </td>
                  </tr>
                ))}
                {shown.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-muted-foreground">
                      Bugun bu turdagi operatsiya yo'q
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        <ExpenseForm cashInDrawer={totals.inDrawer} />
      </div>
    </main>
  )
}

function ExpenseForm({ cashInDrawer }: { cashInDrawer: number }) {
  const toast = useToast()
  const { addExpense } = useOrders()
  const [kind, setKind] = useState<ExpenseKind>('Kimyo vositalari')
  const [amount, setAmount] = useState(0)
  const [source, setSource] = useState<(typeof SOURCES)[number]>('Naqd kassa')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const save = () => {
    if (amount <= 0) return setError('Summani kiriting')
    if (source === 'Naqd kassa' && amount > cashInDrawer)
      return setError(`Kassada faqat ${formatSum(cashInDrawer)} so'm naqd bor`)
    addExpense({ kind, amount, source: source === 'Karta' ? 'Karta' : 'Naqd', note: note.trim() })
    toast(`Chiqim saqlandi: ${formatSum(amount)} so'm · ${kind}`)
    setAmount(0)
    setNote('')
    setError('')
  }

  return (
    <aside className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-4.5 rounded-[18px] border bg-white p-6">
      <h2 className="text-[20px] font-semibold">Chiqim qo'shish</h2>
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-muted-foreground">Turi</span>
        <ChipSelect options={EXPENSE_KINDS} value={kind} onChange={setKind} />
      </div>
      <div className="flex flex-col gap-1.5">
        <MoneyField
          label="Summa"
          value={amount}
          onChange={(n) => {
            setAmount(n)
            setError('')
          }}
        />
        {error && <FieldError>{error}</FieldError>}
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-muted-foreground">Qayerdan</span>
        <ChipSelect options={SOURCES} value={source} onChange={setSource} />
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-muted-foreground">Izoh</span>
        <Textarea
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Masalan: dog' ketkazuvchi, 5 litr"
          className="min-h-16 rounded-xl text-[15px] shadow-none md:text-[15px]"
        />
      </label>
      <Button size="lg" onClick={save}>
        Chiqimni saqlash
      </Button>
      <span className="text-[14px] text-muted-foreground">
        Kunlik hisobot smena yopilganda rahbarga Telegram orqali boradi
      </span>
    </aside>
  )
}
