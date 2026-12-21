import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Card,
  Check,
  ChipButton,
  ChipSelect,
  ClientPicker,
  Field,
  FieldError,
  MoneyField,
  NewOrderShell,
  SegSelect,
  SummaryLines,
  TextField,
  TotalRow,
  clientError,
  emptyClient,
  inputClass,
  type ClientDraft,
} from '@/components/form'
import { useToast } from '@/components/interactive'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { openingRecords, orderPath } from '@/data/orders'
import { useOrders } from '@/data/store'
import {
  addDays,
  ddmm,
  ddmmyyyy,
  formatDec,
  formatSum,
  fromInputDate,
  parseDec,
  toInputDate,
  weekday,
} from '@/lib/format'

const TYPES = { Gilam: 15000, 'Ipak gilam': 35000, Palos: 12000, "Yo'lak": 18000 } as const
type RugType = keyof typeof TYPES
const STAIN_EXTRA = 3000 // so'm per m²
const READY_DAYS = 4

const MODES = ['Filialda', 'Olib kelish bilan'] as const
const SLOTS = ['10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–18:00', '18:00–20:00'] as const
const FULL_SLOTS: (typeof SLOTS)[number][] = ['16:00–18:00']
const DRIVERS = ['Avtomatik · limitga qarab', 'Rustam Aliyev', 'Jasur Toshev', 'Ilhom Qosimov']
const PAYMENTS = ['Yetkazganda', 'Avans', 'Qarzga'] as const

type Row = { key: number; type: RugType; w: string; l: string; stain: boolean }

let rowKey = 0
const newRow = (type: RugType = 'Gilam'): Row => ({ key: ++rowKey, type, w: '', l: '', stain: false })

const area = (r: Row) => parseDec(r.w) * parseDec(r.l)
const rate = (r: Row) => TYPES[r.type] + (r.stain ? STAIN_EXTRA : 0)
const rowSum = (r: Row) => Math.round((area(r) * rate(r)) / 100) * 100

export default function GilamNewPage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { addOrder, nextId } = useOrders()

  const [mode, setMode] = useState<(typeof MODES)[number]>('Olib kelish bilan')
  const [client, setClient] = useState<ClientDraft>(emptyClient)
  const [rows, setRows] = useState<Row[]>(() => [newRow()])
  const [pickupDate, setPickupDate] = useState(toInputDate(addDays(new Date(), 1)))
  const [driver, setDriver] = useState(DRIVERS[0])
  const [slot, setSlot] = useState<(typeof SLOTS)[number]>('10:00–12:00')
  const [payment, setPayment] = useState<(typeof PAYMENTS)[number]>('Yetkazganda')
  const [advance, setAdvance] = useState(0)
  const [smsAll, setSmsAll] = useState(true)
  const [smsDriver, setSmsDriver] = useState(true)
  const [errors, setErrors] = useState<{ client?: string; rows?: string; address?: string }>({})

  const delivery = mode === 'Olib kelish bilan'
  const id = nextId('Gilam')
  const totalArea = rows.reduce((s, r) => s + area(r), 0)
  const total = rows.reduce((s, r) => s + rowSum(r), 0)
  const start = delivery ? fromInputDate(pickupDate) : new Date()
  const ready = addDays(start, READY_DAYS)
  const paid = payment === 'Avans' ? Math.min(advance, total) : 0

  const update = (key: number, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)))
  const remove = (key: number) => setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.key !== key) : rs))

  const save = (sendToDriver: boolean) => {
    const next = {
      client: clientError(client),
      rows: rows.some((r) => area(r) <= 0) ? "Har bir gilamning eni va bo'yini kiriting" : '',
      address: delivery && !client.address.trim() && !clientError(client) ? 'Olib kelish manzilini kiriting' : '',
    }
    setErrors(next)
    if (next.client || next.rows || next.address) {
      toast("Formani to'ldiring: " + [next.client, next.rows, next.address].filter(Boolean)[0], 'error')
      return
    }
    addOrder({
      id,
      date: ddmm(new Date()),
      client: client.name.trim(),
      phone: client.phone.trim(),
      dir: 'Gilam',
      status: 'Yangi',
      badge: 'b-gray',
      due: ddmm(ready),
      sum: total,
      rest: total - paid,
      address: delivery ? client.address.trim() : undefined,
      items: rows.map((r) => ({
        name: `${r.type} ${r.w}×${r.l} m`,
        detail: `${formatDec(area(r))} m² × ${formatSum(rate(r))}${r.stain ? " · dog' ketkazish" : ''}`,
        sum: rowSum(r),
      })),
      ...openingRecords(paid, 'Naqd', delivery ? `olib kelish ${ddmm(start)}, ${slot}` : 'filialda'),
    })
    toast(sendToDriver && delivery ? `Buyurtma ${id} saqlandi va haydovchiga yuborildi` : `Buyurtma ${id} saqlandi`)
    navigate(orderPath(id))
  }

  const aside = (
    <>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[20px] font-semibold">Buyurtma {id}</h2>
        <StatusBadge tone="b-gray">Yangi</StatusBadge>
      </div>
      <SummaryLines
        lines={[
          ['Taxminiy maydon', `${formatDec(totalArea)} m²`],
          ...(delivery ? [['Olib kelish', `${ddmm(start)} · ${slot}`] as [string, string]] : []),
          ["Tayyor bo'ladi", ddmmyyyy(ready)],
          ...(delivery ? [['Olib kelish va yetkazish', 'Bepul'] as [string, string]] : []),
        ]}
      />
      <TotalRow label="Taxminan" value={total} />
      <Field label="To'lov">
        <ChipSelect options={PAYMENTS} value={payment} onChange={setPayment} />
      </Field>
      {payment === 'Avans' && (
        <>
          <MoneyField label="Avans summasi" value={advance} onChange={setAdvance} max={total} />
          <SummaryLines lines={[['Qoldiq', `${formatSum(total - paid)} so'm`]]} />
        </>
      )}
      <Separator className="bg-[#F0F1F3]" />
      <div className="flex flex-col gap-2.5">
        <Check checked={smsAll} onChange={setSmsAll}>
          SMS: qabul, o'lchov va tayyor
        </Check>
        {delivery && (
          <Check checked={smsDriver} onChange={setSmsDriver}>
            Haydovchi yo'lga chiqqanda xabar
          </Check>
        )}
      </div>
      <Button size="lg" onClick={() => save(true)}>
        {delivery ? 'Saqlash va haydovchiga yuborish' : 'Saqlash'}
      </Button>
      {delivery && (
        <Button size="lg" variant="outline" onClick={() => save(false)}>
          Faqat saqlash
        </Button>
      )}
    </>
  )

  const head = 'px-3 text-[13px] font-medium text-muted-foreground'
  const cell = 'px-3 py-3'

  return (
    <NewOrderShell
      subtitle={delivery ? 'Gilam · olib kelish va yetkazish bilan' : 'Gilam · mijoz filialga olib keldi'}
      headerRight={<SegSelect options={MODES} value={mode} onChange={setMode} />}
      aside={aside}
    >
      <ClientPicker
        value={client}
        onChange={(c) => {
          setClient(c)
          setErrors((e) => ({ ...e, client: '' }))
        }}
        error={errors.client}
      />

      <Card
        title={`Gilamlar · ${rows.length}`}
        right={<span className="text-sm text-muted-foreground">Taxminiy o'lcham · aniq o'lchov tsexda</span>}
      >
        <div className="flex flex-wrap gap-2.5">
          {(Object.keys(TYPES) as RugType[]).map((t) => (
            <ChipButton key={t} onClick={() => setRows((rs) => [...rs, newRow(t)])}>
              <Plus className="size-4" />
              {t} · {formatSum(TYPES[t])}/m²
            </ChipButton>
          ))}
        </div>
        <div className="-mx-6 px-3">
          <Table className="min-w-[760px] text-[15px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className={cn(head, 'w-9')}>№</TableHead>
                <TableHead className={cn(head, 'w-[20%]')}>Turi</TableHead>
                <TableHead className={cn(head, 'w-[24%]')}>O'lcham, m</TableHead>
                <TableHead className={cn(head, 'w-[9%] text-right')}>m²</TableHead>
                <TableHead className={cn(head, 'w-[14%]')}>Dog' ketkazish</TableHead>
                <TableHead className={cn(head, 'w-[12%] text-right')}>Narx/m²</TableHead>
                <TableHead className={cn(head, 'w-[13%] text-right')}>Summa</TableHead>
                <TableHead className={cn(head, 'w-11')}>
                  <span className="sr-only">Amallar</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r, i) => {
                const missing = !!errors.rows && area(r) <= 0
                return (
                  <TableRow key={r.key} className="border-[#F0F1F3] hover:bg-transparent">
                    <TableCell className={cn(cell, 'text-muted-foreground')}>{i + 1}</TableCell>
                    <TableCell className={cell}>
                      <Select value={r.type} onValueChange={(v) => update(r.key, { type: v as RugType })}>
                        <SelectTrigger
                          aria-label={`${i + 1}-gilam turi`}
                          className="h-10 w-full rounded-[10px] text-[15px] shadow-none data-[size=default]:h-10"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {(Object.keys(TYPES) as RugType[]).map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className={cell}>
                      <div className="flex items-center gap-1.5">
                        <Input
                          inputMode="decimal"
                          placeholder="eni"
                          aria-label={`${i + 1}-gilam eni`}
                          value={r.w}
                          aria-invalid={missing && !parseDec(r.w) ? true : undefined}
                          className="h-10 w-20 rounded-[10px] text-center text-[15px] shadow-none md:text-[15px]"
                          onChange={(e) => update(r.key, { w: e.target.value })}
                        />
                        <span className="text-muted-foreground">×</span>
                        <Input
                          inputMode="decimal"
                          placeholder="bo'yi"
                          aria-label={`${i + 1}-gilam bo'yi`}
                          value={r.l}
                          aria-invalid={missing && !parseDec(r.l) ? true : undefined}
                          className="h-10 w-20 rounded-[10px] text-center text-[15px] shadow-none md:text-[15px]"
                          onChange={(e) => update(r.key, { l: e.target.value })}
                        />
                      </div>
                    </TableCell>
                    <TableCell className={cn(cell, 'text-right')}>{area(r) ? formatDec(area(r)) : '—'}</TableCell>
                    <TableCell className={cell}>
                      <label className="flex cursor-pointer items-center gap-2">
                        <Checkbox
                          checked={r.stain}
                          onCheckedChange={(v) => update(r.key, { stain: v === true })}
                          className="size-5"
                          aria-label={`${i + 1}-gilam dog' ketkazish`}
                        />
                        <span className="text-sm text-muted-foreground">+{formatSum(STAIN_EXTRA)}</span>
                      </label>
                    </TableCell>
                    <TableCell className={cn(cell, 'text-right')}>{formatSum(rate(r))}</TableCell>
                    <TableCell className={cn(cell, 'text-right font-semibold')}>{formatSum(rowSum(r))}</TableCell>
                    <TableCell className={cell}>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        aria-label={`${i + 1}-gilamni o'chirish`}
                        disabled={rows.length === 1}
                        onClick={() => remove(r.key)}
                      >
                        <Trash2 className="size-[18px]" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
        {errors.rows && <FieldError>{errors.rows}</FieldError>}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ChipButton onClick={() => setRows((rs) => [...rs, newRow()])}>
            <Plus className="size-4" />
            Gilam qo'shish
          </ChipButton>
          <span className="text-sm text-muted-foreground">
            O'lchovda farq chiqsa, mijozga yangi summa SMS bilan boradi
          </span>
        </div>
      </Card>

      {delivery && (
        <Card title="Olib kelish" gap={18}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
            <Field label={`Sana · ${weekday(fromInputDate(pickupDate))}`} htmlFor="pickup-date">
              <Input
                id="pickup-date"
                type="date"
                value={pickupDate}
                min={toInputDate(new Date())}
                onChange={(e) => setPickupDate(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Haydovchi">
              <Select value={driver} onValueChange={setDriver}>
                <SelectTrigger
                  aria-label="Haydovchi"
                  className="h-12 w-full rounded-xl px-4 text-base shadow-none data-[size=default]:h-12"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DRIVERS.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field label="Vaqt oralig'i">
            <ChipSelect options={SLOTS} value={slot} onChange={setSlot} disabled={FULL_SLOTS} />
          </Field>
          <div className="flex flex-col gap-1.5">
            <TextField
              label="Manzil va mo'ljal"
              value={client.address}
              placeholder="Ko'cha, uy, xonadon · podyezd"
              invalid={!!errors.address}
              onChange={(address) => {
                setClient({ ...client, address })
                setErrors((er) => ({ ...er, address: '' }))
              }}
            />
            {errors.address && <FieldError>{errors.address}</FieldError>}
          </div>
        </Card>
      )}
    </NewOrderShell>
  )
}
