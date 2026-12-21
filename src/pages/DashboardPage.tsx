import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Seg } from '@/components/interactive'
import { Badge } from '@/components/ui/badge'
import { DIR_COLORS, formatSum, orderPath } from '@/data/orders'
import {
  DIRECTIONS,
  allPayments,
  attention,
  change,
  debts,
  isInWork,
  ordersIn,
  paymentsIn,
  periodRanges,
  readyWaiting,
  sum,
  READY_WAIT_DAYS,
  type Period,
} from '@/data/stats'
import { useOrders } from '@/data/store'
import { ddmm, hhmm, longDate, startOfDay } from '@/lib/format'

const PERIODS: { key: Period; label: string; prev: string }[] = [
  { key: 'day', label: 'Bugun', prev: 'kechagidan' },
  { key: 'week', label: 'Hafta', prev: "o'tgan haftadan" },
  { key: 'month', label: 'Oy', prev: "o'tgan oydan" },
]

const card = 'flex flex-col gap-2 rounded-[18px] border bg-white p-6'
const kpiLabel = 'text-[14px] font-medium text-muted-foreground'
const kpiValue = 'text-[28px] font-bold tracking-[-0.01em]'
const kpiNote = 'flex flex-wrap items-center gap-2 text-[14px] text-muted-foreground'

export default function DashboardPage() {
  const { orders } = useOrders()
  const [periodIndex, setPeriodIndex] = useState(0)
  const period = PERIODS[periodIndex]

  const s = useMemo(() => {
    const now = new Date()
    const { current, previous } = periodRanges(period.key, now)
    const payments = allPayments(orders)
    const inPeriod = paymentsIn(payments, current)
    const income = sum(inPeriod)
    const newOrders = ordersIn(orders, current, now)
    const byDir = DIRECTIONS.map((dir) => {
      const dirOrders = orders.filter((o) => o.dir === dir)
      return {
        dir,
        income: sum(inPeriod.filter((p) => p.order.dir === dir)),
        fresh: newOrders.filter((o) => o.dir === dir).length,
        inWork: dirOrders.filter(isInWork).length,
        ready: dirOrders.filter((o) => o.status === 'Tayyor').length,
      }
    })
    return {
      now,
      income,
      incomeChange: change(income, sum(paymentsIn(payments, previous))),
      newOrders,
      byDir,
      waiting: readyWaiting(orders, now),
      debt: debts(orders),
      alerts: attention(orders, now),
      recent: payments.slice(0, 6),
    }
  }, [orders, period.key])

  const maxIncome = Math.max(...s.byDir.map((d) => d.income), 1)
  const today = startOfDay(s.now).getTime()

  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Korxona boshqaruvi</h1>
            <span className="text-[17px] text-muted-foreground">{longDate(s.now)} · 1-filial, Chilonzor</span>
          </div>
          <Seg items={PERIODS.map((p) => p.label)} value={periodIndex} onChange={setPeriodIndex} />
        </header>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
          <div className={card}>
            <span className={kpiLabel}>{period.key === 'day' ? 'Bugungi tushum' : 'Tushum'}</span>
            <span className={kpiValue}>{formatSum(s.income)}</span>
            <span className={kpiNote}>
              {s.incomeChange === null ? (
                "Oldingi davrda tushum yo'q"
              ) : (
                <>
                  <Badge variant={s.incomeChange >= 0 ? 'success' : 'danger'}>
                    {s.incomeChange >= 0 ? '+' : '−'}
                    {Math.abs(s.incomeChange)}%
                  </Badge>
                  {period.prev}
                </>
              )}
            </span>
          </div>
          <div className={card}>
            <span className={kpiLabel}>Yangi buyurtmalar</span>
            <span className={kpiValue}>{s.newOrders.length}</span>
            <span className={kpiNote}>{s.byDir.map((d) => `${d.dir} ${d.fresh}`).join(' · ')}</span>
          </div>
          <Link to="/buyurtmalar" className={cn(card, 'text-foreground hover:border-slate-300 hover:no-underline')}>
            <span className={kpiLabel}>Tayyor, olib ketilmagan</span>
            <span className={kpiValue}>{s.waiting.ready.length}</span>
            <span className={kpiNote}>
              {s.waiting.stale.length > 0 ? (
                <Badge variant="warning">
                  {s.waiting.stale.length} tasi {READY_WAIT_DAYS} kundan ortiq
                </Badge>
              ) : (
                `${READY_WAIT_DAYS} kundan ortiq kutayotgani yo'q`
              )}
            </span>
          </Link>
          <div className={card}>
            <span className={kpiLabel}>Mijozlar qarzi</span>
            <span className={kpiValue}>{formatSum(s.debt.total)}</span>
            <span className={kpiNote}>
              {s.debt.clients} ta mijozda · {s.debt.orders.length} ta buyurtma
            </span>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {s.byDir.map((d) => (
            <div key={d.dir} className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[18px] font-semibold">
                  <span
                    className="inline-block size-2 shrink-0 rounded-full"
                    style={{ background: DIR_COLORS[d.dir] }}
                  />
                  {d.dir}
                </span>
                <span className="text-[14px] text-muted-foreground">{d.fresh} ta yangi</span>
              </div>
              <span className="text-[24px] font-bold">
                {formatSum(d.income)} <span className="text-[15px] font-medium text-muted-foreground">so'm</span>
              </span>
              <div
                className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]"
                role="img"
                aria-label={`Tushumdagi ulushi: ${s.income ? Math.round((d.income / s.income) * 100) : 0}%`}
              >
                <i
                  className="block h-full rounded-[3px]"
                  style={{ width: `${(d.income / maxIncome) * 100}%`, background: DIR_COLORS[d.dir] }}
                />
              </div>
              <div className="flex items-center justify-between gap-3 text-[14px] text-muted-foreground">
                <span>
                  Jarayonda: <b className="font-semibold text-foreground">{d.inWork}</b>
                </span>
                <span>
                  Tayyor: <b className="font-semibold text-foreground">{d.ready}</b>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-start gap-5">
          <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-2 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold">Diqqat talab qiladi · {s.alerts.length}</h2>
              <Link to="/buyurtmalar" className="text-[15px]">
                Hammasi
              </Link>
            </div>
            {s.alerts.length === 0 ? (
              <div className="py-6 text-center text-[15px] text-muted-foreground">Hozircha hammasi joyida</div>
            ) : (
              <ul>
                {s.alerts.slice(0, 6).map((a) => (
                  <li
                    key={a.title}
                    className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          'mt-[7px] inline-block size-2 shrink-0 rounded-full',
                          a.tone === 'red' ? 'bg-[#E53935]' : 'bg-[#F59E0B]',
                        )}
                      />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium">{a.title}</span>
                        <span className="text-[14px] text-muted-foreground">{a.detail}</span>
                      </div>
                    </div>
                    <Link to={a.order ? orderPath(a.order.id) : a.link!.to} className="text-[14px] whitespace-nowrap">
                      {a.order ? 'Ochish' : a.link!.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {s.alerts.length > 6 && (
              <span className="text-[14px] text-muted-foreground">Yana {s.alerts.length - 6} ta</span>
            )}
          </section>
          <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-4.5 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold">Tsex holati · Gilam</h2>
              <span className="text-[15px] text-muted-foreground">79 ta gilam</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Qabul qilindi</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[82%] rounded-[3px] bg-primary" />
              </div>
              <span className="text-right font-semibold">18</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>O'lchandi</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[41%] rounded-[3px] bg-primary" />
              </div>
              <span className="text-right font-semibold">9</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Yuvilmoqda</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[64%] rounded-[3px] bg-primary" />
              </div>
              <span className="text-right font-semibold">14</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Quritilmoqda</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-full rounded-[3px] bg-[#F59E0B]" />
              </div>
              <span className="text-right font-semibold">22</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Qadoqlandi</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[32%] rounded-[3px] bg-primary" />
              </div>
              <span className="text-right font-semibold">7</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Tayyor</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[41%] rounded-[3px] bg-[#18794E]" />
              </div>
              <span className="text-right font-semibold">9</span>
            </div>
            <span className="text-[14px] text-muted-foreground">
              Quritish bosqichida navbat ko'p · o'rtacha 2,4 kun
            </span>
          </section>
        </div>

        <section className="flex flex-col gap-2 rounded-[18px] border bg-white p-6 pb-2.5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-semibold">So'nggi to'lovlar</h2>
            <Link to="/kassa" className="text-[15px]">
              Kassaga o'tish
            </Link>
          </div>
          <div className="-mx-6 overflow-x-auto px-3">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-[15px]">
              <thead>
                <tr className="[&>th]:border-b [&>th]:border-[#F0F1F3] [&>th]:px-3 [&>th]:py-3.5 [&>th]:text-left [&>th]:text-[13px] [&>th]:font-medium [&>th]:text-muted-foreground">
                  <th scope="col" className="w-[12%]">
                    Vaqt
                  </th>
                  <th scope="col" className="w-[36%]">
                    Buyurtma
                  </th>
                  <th scope="col" className="w-[20%]">
                    Yo'nalish
                  </th>
                  <th scope="col" className="w-[14%]">
                    Usul
                  </th>
                  <th scope="col" className="w-[18%] !text-right">
                    Summa
                  </th>
                </tr>
              </thead>
              <tbody>
                {s.recent.map((p) => (
                  <tr
                    key={p.order.id + p.at.getTime()}
                    className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0 [&>*]:border-b [&>*]:border-[#F0F1F3] [&>*]:px-3 [&>*]:py-3.5"
                  >
                    <td className="text-muted-foreground">
                      {startOfDay(p.at).getTime() === today ? hhmm(p.at) : `${ddmm(p.at)} ${hhmm(p.at)}`}
                    </td>
                    <th scope="row" className="text-left font-normal">
                      <Link to={orderPath(p.order.id)} className="font-semibold text-foreground hover:text-primary">
                        {p.order.id}
                      </Link>{' '}
                      · {p.order.client}
                    </th>
                    <td>
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="inline-block size-2 shrink-0 rounded-full"
                          style={{ background: DIR_COLORS[p.order.dir] }}
                        />
                        {p.order.dir}
                      </span>
                    </td>
                    <td>{p.method}</td>
                    <td className="text-right font-semibold">+{formatSum(p.amount)}</td>
                  </tr>
                ))}
                {s.recent.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-muted-foreground">
                      Hali to'lovlar yo'q
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  )
}
