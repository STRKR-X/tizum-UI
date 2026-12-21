import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check as CheckIcon,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Phone,
  Printer,
  RotateCcw,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/Avatar'
import { Card, ChipSelect, FieldError, MoneyField, SummaryLines } from '@/components/form'
import { useToast } from '@/components/interactive'
import { StatusBadge } from '@/components/StatusBadge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card as UiCard } from '@/components/ui/card'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import {
  CANCELLED,
  DIR_COLORS,
  STATUS_FLOW,
  formatSum,
  isClosed,
  nextStatus,
  stepIndex,
  type Order,
  type PayMethod,
} from '@/data/orders'
import { useOrders } from '@/data/store'
import { stamp } from '@/lib/format'

const METHODS: readonly PayMethod[] = ['Naqd', 'Karta', 'Click']

/** Wording of the main action for each target status. */
const ACTION_LABEL: Record<string, string> = {
  Jarayonda: 'Ishni boshlash',
  Tayyor: 'Tayyor deb belgilash',
  "Yo'lda": 'Yetkazishga yuborish',
  Topshirildi: 'Mijozga topshirish',
}

export default function OrderDetailPage() {
  const { num = '' } = useParams()
  const { orders } = useOrders()
  const order = orders.find((o) => o.id === `#${num}`)

  if (!order) {
    return (
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <BackLink />
        <UiCard className="items-center gap-3 rounded-[18px] p-10 text-center shadow-none">
          <h1 className="text-2xl font-bold">Buyurtma #{num} topilmadi</h1>
          <span className="text-muted-foreground">Raqamni tekshiring yoki buyurtmalar ro'yxatidan tanlang.</span>
          <Button asChild variant="outline" size="lg" className="mt-2">
            <Link to="/buyurtmalar">Buyurtmalar ro'yxati</Link>
          </Button>
        </UiCard>
      </main>
    )
  }
  return <OrderDetail key={order.id} order={order} />
}

function BackLink() {
  return (
    <Link
      to="/buyurtmalar"
      className="inline-flex w-fit items-center gap-1.5 text-[15px] text-muted-foreground hover:text-foreground hover:no-underline"
    >
      <ArrowLeft className="size-4" />
      Buyurtmalar
    </Link>
  )
}

function OrderDetail({ order }: { order: Order }) {
  const toast = useToast()
  const { setStatus, cancelOrder } = useOrders()
  const [handoverOpen, setHandoverOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)

  const cancelled = order.status === CANCELLED
  const closed = isClosed(order)
  const next = nextStatus(order)
  const canRewash = order.dir !== 'Cleaning' && ['Jarayonda', 'Tayyor'].includes(order.status)

  const advance = () => {
    if (!next) return
    if (next === 'Topshirildi' && order.rest > 0) {
      setHandoverOpen(true)
      return
    }
    setStatus(order.id, next)
    toast(`${order.id} · holat: ${next}`)
  }

  return (
    <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
      <div className="flex flex-col gap-3">
        <BackLink />
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[34px] font-bold tracking-[-0.01em]">Buyurtma {order.id}</h1>
              <StatusBadge tone={order.badge}>{order.status}</StatusBadge>
            </div>
            <span className="inline-flex flex-wrap items-center gap-2 text-[17px] text-muted-foreground">
              <span className="size-2 rounded-full" style={{ background: DIR_COLORS[order.dir] }} />
              {order.dir} · qabul {order.date} · muddat {order.due}
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="outline" size="lg" onClick={() => toast(`${order.id} cheki chop etishga yuborildi`)}>
              <Printer className="size-[18px]" />
              Chek
            </Button>
            <Button variant="outline" size="lg" onClick={() => toast(`${order.client}ga SMS yuborildi`)}>
              <MessageSquare className="size-[18px]" />
              SMS
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon-lg" aria-label="Boshqa amallar" disabled={closed}>
                  <MoreHorizontal className="size-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-52 rounded-[14px] p-1.5">
                <DropdownMenuItem
                  variant="destructive"
                  className="cursor-pointer gap-2.5 rounded-[10px] px-3 py-2.5 text-[15px]"
                  onSelect={() => setCancelOpen(true)}
                >
                  <X />
                  Buyurtmani bekor qilish
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
          <UiCard className="gap-6 rounded-[18px] p-6 shadow-none">
            {cancelled ? (
              <div
                role="status"
                className="flex items-center gap-3 rounded-xl bg-danger-soft px-4 py-3 text-destructive"
              >
                <X className="size-5 shrink-0" />
                <span className="font-medium">Buyurtma bekor qilingan</span>
              </div>
            ) : (
              <Stepper order={order} />
            )}
            {!closed && (
              <div className="flex flex-wrap items-center gap-3">
                {next && (
                  <Button size="lg" onClick={advance}>
                    {ACTION_LABEL[next] ?? next}
                    <ArrowRight className="size-[18px]" />
                  </Button>
                )}
                {canRewash && (
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => {
                      setStatus(order.id, 'Qayta tozalash', 'sifat nazorati')
                      toast(`${order.id} qayta tozalashga qaytarildi`)
                    }}
                  >
                    <RotateCcw className="size-[18px]" />
                    Qayta tozalashga
                  </Button>
                )}
                {next && <span className="text-sm text-muted-foreground">Keyingi bosqich: {next}</span>}
              </div>
            )}
          </UiCard>

          <ItemsCard order={order} />
          <HistoryCard order={order} />
        </div>

        <aside className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
          <ClientCard order={order} />
          <PaymentCard order={order} />
        </aside>
      </div>

      <AlertDialog open={handoverOpen} onOpenChange={setHandoverOpen}>
        <AlertDialogContent className="rounded-[20px] p-7 sm:max-w-[440px]">
          <AlertDialogHeader className="text-left sm:text-left">
            <AlertDialogTitle className="text-[22px] font-bold">Qarz bilan topshirilsinmi?</AlertDialogTitle>
            <AlertDialogDescription className="text-base leading-relaxed">
              {order.client}ning {formatSum(order.rest)} so'm qarzi qoladi va mijozlar qarzi ro'yxatiga tushadi.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="grid grid-cols-2 gap-3 sm:grid-cols-2">
            <AlertDialogCancel size="lg">Avval to'lov</AlertDialogCancel>
            <AlertDialogAction
              size="lg"
              onClick={() => {
                setStatus(order.id, 'Topshirildi', `qarz ${formatSum(order.rest)} so'm`)
                toast(`${order.id} qarz bilan topshirildi`)
              }}
            >
              Qarzga topshirish
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <CancelDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        onConfirm={(reason) => {
          cancelOrder(order.id, reason)
          toast(`${order.id} bekor qilindi`)
        }}
      />
    </main>
  )
}

/* ---------- Status stepper ---------- */

function Stepper({ order }: { order: Order }) {
  const flow = STATUS_FLOW[order.dir]
  const current = stepIndex(order)
  const side = flow[current] !== order.status ? order.status : null
  return (
    <ol
      className="grid"
      style={{ gridTemplateColumns: `repeat(${flow.length}, minmax(0, 1fr))` }}
      aria-label="Buyurtma bosqichlari"
    >
      {flow.map((step, i) => {
        const done = i < current || order.status === 'Topshirildi'
        const active = i === current && order.status !== 'Topshirildi'
        return (
          <li
            key={step}
            aria-current={active ? 'step' : undefined}
            className="relative flex flex-col items-center gap-2.5 text-center"
          >
            {i < flow.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-[15px] right-[calc(-50%+20px)] left-[calc(50%+20px)] h-0.5',
                  i < current || order.status === 'Topshirildi' ? 'bg-primary' : 'bg-border',
                )}
              />
            )}
            <span
              className={cn(
                'flex size-8 items-center justify-center rounded-full border-2 text-sm font-semibold',
                done && 'border-primary bg-primary text-primary-foreground',
                active &&
                  (side
                    ? 'border-destructive bg-danger-soft text-destructive'
                    : 'border-primary bg-accent text-primary'),
                !done && !active && 'border-border bg-white text-muted-foreground',
              )}
            >
              {done ? <CheckIcon className="size-4" strokeWidth={2.6} /> : i + 1}
            </span>
            <span
              className={cn(
                'text-[13px] leading-[1.3]',
                done || active ? 'font-medium text-foreground' : 'text-muted-foreground',
              )}
            >
              {step}
            </span>
            {active && side && <StatusBadge tone={order.badge}>{side}</StatusBadge>}
          </li>
        )
      })}
    </ol>
  )
}

/* ---------- Items ---------- */

function ItemsCard({ order }: { order: Order }) {
  const items = order.items ?? []
  const head = 'px-3 text-[13px] font-medium text-muted-foreground'
  return (
    <Card title={`Buyurtma tarkibi${items.length ? ` · ${items.length}` : ''}`}>
      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed p-6 text-center text-[15px] text-muted-foreground">
          Bu buyurtma uchun tarkib kiritilmagan
        </div>
      ) : (
        <div className="-mx-6 px-3">
          <Table className="text-[15px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className={head}>Nomi</TableHead>
                <TableHead className={cn(head, 'text-right')}>Summa</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((it, i) => (
                <TableRow key={i} className="border-[#F0F1F3] hover:bg-transparent">
                  <TableCell className="px-3 py-3 whitespace-normal">
                    <div className="font-medium">{it.name}</div>
                    {it.detail && <div className="text-sm text-muted-foreground">{it.detail}</div>}
                  </TableCell>
                  <TableCell className="px-3 py-3 text-right font-medium">{formatSum(it.sum)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter className="bg-transparent">
              <TableRow className="hover:bg-transparent">
                <TableCell className="px-3 py-3.5 text-base font-semibold">Jami</TableCell>
                <TableCell className="px-3 py-3.5 text-right text-base font-bold">
                  {formatSum(order.sum)} so'm
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      )}
    </Card>
  )
}

/* ---------- History ---------- */

function HistoryCard({ order }: { order: Order }) {
  const history = order.history ?? []
  // Sample orders have no creation entry: show the order date instead.
  const created = history.some((e) => e.text.startsWith('Buyurtma qabul qilindi'))
    ? []
    : [{ at: '', text: `Buyurtma qabul qilindi · ${order.date}` }]
  const entries = [...history].reverse().concat(created)
  return (
    <Card title="Tarix">
      <ol className="flex flex-col">
        {entries.map((e, i) => (
          <li key={i} className="relative flex gap-3.5 pb-5 last:pb-0">
            {i < entries.length - 1 && (
              <span aria-hidden="true" className="absolute top-3 bottom-0 left-[5px] w-px bg-border" />
            )}
            <span
              aria-hidden="true"
              className={cn(
                'mt-1.5 size-[11px] shrink-0 rounded-full border-2',
                i === 0 ? 'border-primary bg-primary' : 'border-border bg-white',
              )}
            />
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[15px]">{e.text}</span>
              {e.at && <span className="text-[13px] text-muted-foreground">{stamp(e.at)} · Bobur Tursunov</span>}
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}

/* ---------- Client ---------- */

function ClientCard({ order }: { order: Order }) {
  return (
    <UiCard className="gap-4 rounded-[18px] p-6 shadow-none">
      <h2 className="text-[20px] font-semibold">Mijoz</h2>
      <div className="flex items-center gap-3.5">
        <Avatar name={order.client} className="size-11 text-[15px]" />
        <div className="flex min-w-0 flex-col">
          <span className="text-base font-semibold">{order.client}</span>
          <a href={`tel:${order.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 text-sm">
            <Phone className="size-3.5" />
            {order.phone}
          </a>
        </div>
      </div>
      {order.address && (
        <div className="flex items-start gap-2 text-[15px] text-muted-foreground">
          <MapPin className="mt-0.5 size-4 shrink-0" />
          {order.address}
        </div>
      )}
    </UiCard>
  )
}

/* ---------- Payments ---------- */

function PaymentCard({ order }: { order: Order }) {
  const toast = useToast()
  const { addPayment } = useOrders()
  const [amount, setAmount] = useState(0)
  const [method, setMethod] = useState<PayMethod>('Naqd')
  const [error, setError] = useState('')

  const paid = order.sum - order.rest
  const recorded = (order.payments ?? []).reduce((s, p) => s + p.amount, 0)
  const earlier = paid - recorded
  const canPay = order.rest > 0 && order.status !== CANCELLED

  const submit = () => {
    if (amount <= 0) return setError("To'lov summasini kiriting")
    addPayment(order.id, amount, method)
    toast(`${formatSum(amount)} so'm qabul qilindi · ${method}`)
    setAmount(0)
    setError('')
  }

  return (
    <UiCard className="gap-[18px] rounded-[18px] p-6 shadow-none">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[20px] font-semibold">To'lov</h2>
        {order.rest === 0 ? (
          <Badge variant="success">To'liq to'langan</Badge>
        ) : (
          <Badge variant="danger">Qarz {formatSum(order.rest)}</Badge>
        )}
      </div>
      <SummaryLines
        lines={[
          ['Jami', `${formatSum(order.sum)} so'm`],
          ["To'langan", `${formatSum(paid)} so'm`],
          [
            'Qoldiq',
            <b key="r" className={cn(order.rest > 0 && 'text-destructive')}>
              {formatSum(order.rest)} so'm
            </b>,
          ],
        ]}
      />

      {(recorded > 0 || earlier > 0) && (
        <>
          <Separator className="bg-[#F0F1F3]" />
          <ul className="flex flex-col gap-2.5 text-[15px]" aria-label="To'lovlar">
            {earlier > 0 && (
              <li className="flex justify-between gap-3">
                <span className="text-muted-foreground">Avval to'langan</span>
                <span className="font-medium">{formatSum(earlier)}</span>
              </li>
            )}
            {(order.payments ?? []).map((p, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span className="text-muted-foreground">
                  {stamp(p.at)} · {p.method}
                </span>
                <span className="font-medium">+{formatSum(p.amount)}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {canPay && (
        <>
          <Separator className="bg-[#F0F1F3]" />
          <div className="flex flex-col gap-1.5">
            <MoneyField
              label="Qabul qilinadigan summa"
              value={amount}
              onChange={(n) => {
                setAmount(n)
                setError('')
              }}
              max={order.rest}
            />
            {error && <FieldError>{error}</FieldError>}
            <Button
              variant="link"
              className="h-auto self-start p-0 text-sm"
              onClick={() => {
                setAmount(order.rest)
                setError('')
              }}
            >
              Qoldiqni to'liq: {formatSum(order.rest)}
            </Button>
          </div>
          <ChipSelect options={METHODS} value={method} onChange={setMethod} />
          <Button size="lg" onClick={submit}>
            To'lovni qabul qilish
          </Button>
        </>
      )}
    </UiCard>
  )
}

/* ---------- Cancel ---------- */

function CancelDialog({
  open,
  onOpenChange,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  onConfirm: (reason: string) => void
}) {
  const [reason, setReason] = useState('')
  return (
    <AlertDialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v)
        if (!v) setReason('')
      }}
    >
      <AlertDialogContent className="rounded-[20px] p-7 sm:max-w-[460px]">
        <AlertDialogHeader className="text-left sm:text-left">
          <AlertDialogTitle className="text-[22px] font-bold">Buyurtmani bekor qilasizmi?</AlertDialogTitle>
          <AlertDialogDescription className="text-base leading-relaxed">
            Buyurtma ro'yxatda qoladi, lekin uning holati endi o'zgarmaydi. Bu amalni qaytarib bo'lmaydi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <Textarea
          aria-label="Bekor qilish sababi"
          placeholder="Sababi (ixtiyoriy)"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="min-h-20 rounded-xl text-base shadow-none md:text-base"
        />
        <AlertDialogFooter className="grid grid-cols-2 gap-3 sm:grid-cols-2">
          <AlertDialogCancel size="lg">Ortga</AlertDialogCancel>
          <AlertDialogAction variant="destructive" size="lg" onClick={() => onConfirm(reason.trim())}>
            Bekor qilish
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
