import { useId, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check as CheckIcon, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Card,
  Check,
  ChipSelect,
  ClientPicker,
  Field,
  FieldError,
  MoneyField,
  NewOrderShell,
  SegSelect,
  SummaryLines,
  TotalRow,
  UnitInput,
  clientError,
  emptyClient,
  inputClass,
  type ClientDraft,
} from '@/components/form'
import { useToast } from '@/components/interactive'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { openingRecords, orderPath } from '@/data/orders'
import { useOrders } from '@/data/store'
import { addDays, ddmm, formatSum, fromInputDate, parseDec, toInputDate, weekday } from '@/lib/format'

const PLACES = ['Kvartira', 'Uy-hovli', 'Ofis'] as const
const PLACE_K: Record<(typeof PLACES)[number], number> = { Kvartira: 1, 'Uy-hovli': 1.15, Ofis: 0.9 }
const SERVICES = {
  'Umumiy tozalash': 8000,
  'Remontdan keyin': 12000,
  'Deraza yuvish': 0,
  'Mebel ximchistka': 10000,
} as const
type Service = keyof typeof SERVICES
const EXTRAS = [
  { key: 'window', label: 'Deraza yuvish', price: 25000, perUnit: true },
  { key: 'fridge', label: 'Muzlatkich ichi', price: 50000 },
  { key: 'balcony', label: 'Balkon', price: 40000 },
  { key: 'cabinets', label: 'Oshxona shkaflari ichi', price: 60000 },
] as const
type ExtraKey = (typeof EXTRAS)[number]['key']
const TIMES = ['09:00', '10:00', '13:00', '15:00'] as const
const BUSY_TIMES: (typeof TIMES)[number][] = ['13:00']
const CREWS = [
  { name: 'Brigada 1', lead: 'Sardor · 3 kishi', busy: false, note: "10:00 dan bo'sh", size: 3 },
  { name: 'Brigada 2', lead: 'Jahongir · 4 kishi', busy: true, note: 'Band · 09:00–15:00', size: 4 },
  { name: 'Brigada 3', lead: 'Otabek · 2 kishi', busy: false, note: "Bo'sh", size: 2 },
]

const round100 = (n: number) => Math.round(n / 100) * 100

export default function CleaningNewPage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { addOrder, nextId } = useOrders()

  const [place, setPlace] = useState<(typeof PLACES)[number]>('Kvartira')
  const [client, setClient] = useState<ClientDraft>(emptyClient)
  const [service, setService] = useState<Service>('Umumiy tozalash')
  const [area, setArea] = useState('')
  const [rooms, setRooms] = useState('')
  const [baths, setBaths] = useState('')
  const [extras, setExtras] = useState<Record<ExtraKey, boolean>>({
    window: false,
    fridge: false,
    balcony: false,
    cabinets: false,
  })
  const [windows, setWindows] = useState('4')
  const [date, setDate] = useState(toInputDate(addDays(new Date(), 1)))
  const [time, setTime] = useState<(typeof TIMES)[number]>('10:00')
  const [crew, setCrew] = useState('Brigada 1')
  const [advance, setAdvance] = useState(0)
  const [photos, setPhotos] = useState(true)
  const [confirmLink, setConfirmLink] = useState(true)
  const [sms, setSms] = useState(true)
  const [errors, setErrors] = useState<{ client?: string; area?: string }>({})

  const id = nextId('Cleaning')
  const m2 = parseDec(area)
  const rateM2 = round100(SERVICES[service] * PLACE_K[place])
  const base = round100(m2 * rateM2)
  const windowCount = Math.max(0, Math.floor(parseDec(windows)))
  const extraLines = EXTRAS.filter((e) => extras[e.key]).map((e) => {
    const qty = 'perUnit' in e ? windowCount : 1
    return { label: qty > 1 ? `${e.label.split(' ')[0]} · ${qty} ta` : e.label, sum: e.price * qty }
  })
  const total = base + extraLines.reduce((s, l) => s + l.sum, 0)
  const crewSize = CREWS.find((c) => c.name === crew)?.size ?? 3
  const hours = Math.max(2, Math.round((m2 / 20 + extraLines.length * 0.5) * (3 / crewSize)))
  const [h, mm] = time.split(':').map(Number)
  const end = `${String(Math.min(h + hours, 23)).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
  const day = fromInputDate(date)

  const save = (sendToCrew: boolean) => {
    const next = {
      client: clientError(client) || (!client.address.trim() ? 'Ish bajariladigan manzilni kiriting' : ''),
      area:
        service !== 'Deraza yuvish' && m2 <= 0
          ? 'Maydonni kiriting'
          : total <= 0
            ? "Xizmat yoki qo'shimcha tanlang"
            : '',
    }
    setErrors(next)
    const first = [next.client, next.area].find(Boolean)
    if (first) {
      toast("Formani to'ldiring: " + first, 'error')
      return
    }
    const paid = Math.min(advance, total)
    addOrder({
      id,
      date: ddmm(new Date()),
      client: client.name.trim(),
      phone: client.phone.trim(),
      dir: 'Cleaning',
      status: 'Yangi',
      badge: 'b-gray',
      due: ddmm(day),
      sum: total,
      rest: total - paid,
      address: client.address.trim(),
      items: [
        ...(base > 0 ? [{ name: service, detail: `${area} m² × ${formatSum(rateM2)} · ${place}`, sum: base }] : []),
        ...extraLines.map((l) => ({ name: l.label, sum: l.sum })),
      ],
      ...openingRecords(paid, 'Naqd', `${ddmm(day)} ${time}, ${crew}`),
    })
    toast(sendToCrew ? `Buyurtma ${id} saqlandi va ${crew}ga yuborildi` : `Buyurtma ${id} saqlandi`)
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
          ...(base > 0 ? [[`${area || 0} m² × ${formatSum(rateM2)}`, formatSum(base)] as [string, string]] : []),
          ...extraLines.map((l) => [l.label, formatSum(l.sum)] as [string, string]),
          ['Sana', `${ddmm(day)} · ${weekday(day)}`],
          [
            'Taxminiy vaqt',
            <b key="t">
              ~{hours} soat · {time}–{end}
            </b>,
          ],
          ['Brigada', crew],
        ]}
      />
      <TotalRow value={total} />
      <MoneyField label="Avans" value={advance} onChange={setAdvance} max={total} />
      <Separator className="bg-[#F0F1F3]" />
      <div className="flex flex-col gap-2.5">
        <Check checked={photos} onChange={setPhotos}>
          Oldin/keyin rasm majburiy
        </Check>
        <Check checked={confirmLink} onChange={setConfirmLink}>
          Mijoz ishni havola orqali tasdiqlaydi
        </Check>
        <Check checked={sms} onChange={setSms}>
          SMS: brigada yo'lga chiqqanda
        </Check>
      </div>
      <Button size="lg" onClick={() => save(true)}>
        <Send className="size-[18px]" />
        Saqlash va brigadaga yuborish
      </Button>
      <Button size="lg" variant="outline" onClick={() => save(false)}>
        Faqat saqlash
      </Button>
    </>
  )

  return (
    <NewOrderShell
      subtitle="Cleaning · ish mijoz manzilida bajariladi"
      headerRight={<SegSelect options={PLACES} value={place} onChange={setPlace} />}
      aside={aside}
    >
      <ClientPicker
        value={client}
        onChange={(c) => {
          setClient(c)
          setErrors((e) => ({ ...e, client: '' }))
        }}
        withAddress
        error={errors.client}
      />

      <Card title="Xizmat va hisob" gap={18}>
        <ChipSelect
          options={Object.keys(SERVICES) as Service[]}
          value={service}
          onChange={(s) => {
            setService(s)
            if (s === 'Deraza yuvish') setExtras((x) => ({ ...x, window: true }))
          }}
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3.5">
          <NumField
            label="Maydon"
            unit="m²"
            value={area}
            onChange={(v) => {
              setArea(v)
              setErrors((er) => ({ ...er, area: '' }))
            }}
            invalid={!!errors.area && m2 <= 0}
          />
          <NumField label="Xonalar" unit="ta" value={rooms} onChange={setRooms} />
          <NumField label="Hammom" unit="ta" value={baths} onChange={setBaths} />
        </div>
        {errors.area && <FieldError>{errors.area}</FieldError>}
        <span className="text-sm text-muted-foreground">
          {SERVICES[service]
            ? `${service}: ${formatSum(rateM2)} so'm/m² (${place.toLowerCase()})`
            : 'Deraza yuvish: faqat dona hisobida'}
        </span>
        <div className="flex flex-col gap-2.5">
          <span className="text-[13px] font-medium text-muted-foreground">Qo'shimchalar</span>
          {EXTRAS.map((e) => (
            <div key={e.key} className="flex flex-wrap items-center justify-between gap-3">
              <Check checked={extras[e.key]} onChange={(v) => setExtras((x) => ({ ...x, [e.key]: v }))}>
                {e.label}
              </Check>
              <span className="flex items-center gap-2.5">
                {'perUnit' in e && extras.window && (
                  <Input
                    className="h-10 w-[70px] rounded-[10px] text-center text-[15px] shadow-none md:text-[15px]"
                    inputMode="numeric"
                    aria-label="Derazalar soni"
                    value={windows}
                    onChange={(ev) => setWindows(ev.target.value)}
                  />
                )}
                <span className="text-sm text-muted-foreground">
                  {formatSum(e.price)}
                  {'perUnit' in e ? ' / dona' : ''}
                </span>
              </span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Sana va brigada" gap={18}>
        <Field label={`Sana · ${weekday(day)}`} htmlFor="cleaning-date" className="max-w-80">
          <Input
            id="cleaning-date"
            type="date"
            value={date}
            min={toInputDate(new Date())}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Boshlanish vaqti">
          <ChipSelect options={TIMES} value={time} onChange={setTime} disabled={BUSY_TIMES} />
        </Field>
        <div
          role="radiogroup"
          aria-label="Brigada"
          className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3"
        >
          {CREWS.map((c) => {
            const on = crew === c.name
            return (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={c.busy}
                onClick={() => setCrew(c.name)}
                className={cn(
                  'flex cursor-pointer flex-col items-start gap-1 rounded-[14px] border bg-background p-4 text-left transition-colors outline-none hover:border-slate-300 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-70',
                  on && 'border-brand-ring bg-accent hover:border-brand-ring',
                )}
              >
                <span className="flex w-full items-center justify-between">
                  <b className="font-semibold">{c.name}</b>
                  {on && <CheckIcon className="size-4 text-primary" />}
                </span>
                <span className="text-sm text-muted-foreground">{c.lead}</span>
                <StatusBadge tone={c.busy ? 'b-red' : 'b-green'}>{c.note}</StatusBadge>
              </button>
            )
          })}
        </div>
        <span className="text-sm text-muted-foreground">
          Band brigadani tanlab bo'lmaydi · bir vaqtga ikki buyurtma tushmaydi
        </span>
      </Card>
    </NewOrderShell>
  )
}

function NumField({
  label,
  unit,
  value,
  onChange,
  invalid,
}: {
  label: string
  unit: string
  value: string
  onChange: (v: string) => void
  invalid?: boolean
}) {
  const id = useId()
  return (
    <Field label={label} htmlFor={id}>
      <UnitInput
        id={id}
        unit={unit}
        inputMode="decimal"
        value={value}
        placeholder="0"
        aria-invalid={invalid || undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  )
}
