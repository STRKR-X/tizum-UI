import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, Plus, QrCode, Trash2 } from 'lucide-react'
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
  SimpleSelect,
  SummaryLines,
  TextField,
  TotalRow,
  clientError,
  emptyClient,
  type ClientDraft,
} from '@/components/form'
import { useToast } from '@/components/interactive'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { openingRecords, orderPath } from '@/data/orders'
import { useOrders } from '@/data/store'
import { addDays, ddmm, ddmmyyyy, formatSum, parseMoney } from '@/lib/format'

const PRESETS = { Kostyum: 80000, Shim: 35000, "Ko'ylak": 25000, Galstuk: 15000, Parda: 60000 } as const
const SERVICES = ['Ximchistka', 'Yuvish, dazmol', 'Tozalash', 'Faqat dazmol'] as const
const CARE = ['Oddiy', 'Past harorat', "Qo'lda", "Bug' bilan emas"] as const
const ZIPPER = ["Yo'q", 'Ishlaydi', 'Buzilgan'] as const
const MODES = ['Filialda', 'Olib kelish bilan'] as const
const PAYMENTS = ['Naqd', 'Karta', 'Qarzga'] as const
const READY_DAYS = 3

type Item = {
  key: number
  name: string
  note: string
  service: (typeof SERVICES)[number]
  price: number
  stain: boolean
  stainWhere: string
  torn: boolean
  buttons: string
  zipper: (typeof ZIPPER)[number]
  care: (typeof CARE)[number]
}

let itemKey = 0
const newItem = (name: string, price: number): Item => ({
  key: ++itemKey,
  name,
  note: '',
  service: 'Ximchistka',
  price,
  stain: false,
  stainWhere: '',
  torn: false,
  buttons: '',
  zipper: "Yo'q",
  care: 'Oddiy',
})

function checkBadge(it: Item): [string, string] {
  if (it.stain) return ["Dog'", 'b-red']
  if (it.torn) return ['Yirtiq', 'b-red']
  if (it.zipper === 'Buzilgan') return ['Fermuar buzuq', 'b-amber']
  if (/yo'q|kam/i.test(it.buttons)) return [it.buttons, 'b-amber']
  return ['Muammosiz', 'b-green']
}

const shelf = (i: number) => `A${Math.floor(i / 2) + 1}`

export default function XimNewPage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { addOrder, nextId } = useOrders()

  const [mode, setMode] = useState<(typeof MODES)[number]>('Filialda')
  const [client, setClient] = useState<ClientDraft>(emptyClient)
  const [items, setItems] = useState<Item[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [payment, setPayment] = useState<(typeof PAYMENTS)[number]>('Naqd')
  const [advance, setAdvance] = useState(0)
  const [sms, setSms] = useState(true)
  const [telegram, setTelegram] = useState(true)
  const [errors, setErrors] = useState<{ client?: string; items?: string; address?: string }>({})

  const id = nextId('Ximchistka')
  const num = id.replace('#', '')
  const total = items.reduce((s, it) => s + it.price, 0)
  const paid = payment === 'Qarzga' ? 0 : Math.min(advance, total)
  const ready = addDays(new Date(), READY_DAYS)
  const current = items.find((it) => it.key === selected) ?? null
  const currentIndex = current ? items.indexOf(current) : -1

  const add = (name: string, price: number) => {
    const it = newItem(name, price)
    setItems((list) => [...list, it])
    setSelected(it.key)
    setErrors((e) => ({ ...e, items: '' }))
  }
  const update = (key: number, patch: Partial<Item>) =>
    setItems((list) => list.map((it) => (it.key === key ? { ...it, ...patch } : it)))
  const remove = (key: number) => {
    setItems((list) => list.filter((it) => it.key !== key))
    if (selected === key) setSelected(null)
  }

  const save = (printQr: boolean) => {
    const next = {
      client: clientError(client),
      items:
        items.length === 0
          ? "Kamida bitta kiyim qo'shing"
          : items.some((it) => !it.price)
            ? 'Har bir kiyim narxini kiriting'
            : '',
      address:
        mode === 'Olib kelish bilan' && !clientError(client) && !client.address.trim()
          ? 'Olib kelish manzilini kiriting'
          : '',
    }
    setErrors(next)
    const first = [next.client, next.items, next.address].find(Boolean)
    if (first) {
      toast("Formani to'ldiring: " + first, 'error')
      return
    }
    addOrder({
      id,
      date: ddmm(new Date()),
      client: client.name.trim(),
      phone: client.phone.trim(),
      dir: 'Ximchistka',
      status: 'Yangi',
      badge: 'b-gray',
      due: ddmm(ready),
      sum: total,
      rest: total - paid,
      address: mode === 'Olib kelish bilan' ? client.address.trim() : undefined,
      items: items.map((it, i) => ({
        name: `#${num}-${String(i + 1).padStart(2, '0')} · ${it.name}`,
        detail: [it.service, checkBadge(it)[0], it.note].filter(Boolean).join(' · '),
        sum: it.price,
      })),
      ...openingRecords(paid, payment === 'Karta' ? 'Karta' : 'Naqd', `${items.length} ta kiyim`),
    })
    toast(
      printQr ? `Buyurtma ${id} saqlandi · ${items.length} ta QR chop etishga yuborildi` : `Buyurtma ${id} saqlandi`,
    )
    navigate(orderPath(id))
  }

  const aside = (
    <>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[20px] font-semibold">Buyurtma {id}</h2>
        <StatusBadge tone="b-teal">Qabul</StatusBadge>
      </div>
      <SummaryLines
        lines={[
          ['Qabul sanasi', ddmmyyyy(new Date())],
          ["Tayyor bo'ladi", ddmmyyyy(ready)],
          [`${items.length} ta kiyim`, formatSum(total)],
        ]}
      />
      <TotalRow value={total} />
      <Field label="To'lov turi">
        <ChipSelect options={PAYMENTS} value={payment} onChange={setPayment} />
      </Field>
      <MoneyField
        label="Avans"
        value={payment === 'Qarzga' ? 0 : advance}
        onChange={setAdvance}
        disabled={payment === 'Qarzga'}
        max={total}
      />
      <SummaryLines
        lines={[
          ["To'langan", formatSum(paid)],
          [
            'Qoldiq',
            <b key="r" className={cn(total - paid > 0 && 'text-destructive')}>
              {formatSum(total - paid)}
            </b>,
          ],
        ]}
      />
      <Separator className="bg-[#F0F1F3]" />
      <div className="flex flex-col gap-2.5">
        <Check checked={sms} onChange={setSms}>
          SMS: qabul va tayyor bo'lganda
        </Check>
        <Check checked={telegram} onChange={setTelegram}>
          Telegram bot orqali
        </Check>
      </div>
      <Button size="lg" onClick={() => save(true)}>
        <QrCode className="size-[18px]" />
        Saqlash va {items.length || ''} ta QR chop etish
      </Button>
      <Button size="lg" variant="outline" onClick={() => save(false)}>
        Faqat saqlash
      </Button>
    </>
  )

  const head = 'px-3 text-[13px] font-medium text-muted-foreground'
  const cell = 'px-3 py-3'
  const small = 'h-10 rounded-[10px] text-[15px] shadow-none md:text-[15px]'

  return (
    <NewOrderShell
      subtitle="Ximchistka · har bir kiyim alohida QR-kod bilan qabul qilinadi"
      headerRight={<SegSelect options={MODES} value={mode} onChange={setMode} />}
      aside={aside}
      footnote="Narx va tayyor bo'lish sanasi xizmat turidan avtomatik qo'yiladi"
    >
      <ClientPicker
        value={client}
        onChange={(c) => {
          setClient(c)
          setErrors((e) => ({ ...e, client: '' }))
        }}
        withAddress={mode === 'Olib kelish bilan'}
        error={errors.client || errors.address}
      />

      <Card
        title={`Kiyimlar · ${items.length}`}
        right={
          <span className="text-sm text-muted-foreground">
            {current
              ? `#${num}-${String(currentIndex + 1).padStart(2, '0')} tanlandi`
              : 'Tekshirish uchun kiyimni tanlang'}
          </span>
        }
        gap={18}
      >
        <div className="flex flex-wrap gap-2.5">
          {(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((n) => (
            <ChipButton key={n} onClick={() => add(n, PRESETS[n])}>
              <Plus className="size-4" />
              {n} · {formatSum(PRESETS[n])}
            </ChipButton>
          ))}
          <ChipButton onClick={() => add('Boshqa', 0)}>
            <Plus className="size-4" />
            Boshqa
          </ChipButton>
        </div>
        {items.length > 0 ? (
          <div className="-mx-6 px-3">
            <Table className="min-w-[760px] text-[15px]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className={cn(head, 'w-11')}>
                    <span className="sr-only">Tanlash</span>
                  </TableHead>
                  <TableHead className={cn(head, 'w-[28%]')}>Kiyim</TableHead>
                  <TableHead className={cn(head, 'w-[20%]')}>Xizmat</TableHead>
                  <TableHead className={cn(head, 'w-[18%]')}>Tekshiruv</TableHead>
                  <TableHead className={cn(head, 'w-[8%]')}>Tokcha</TableHead>
                  <TableHead className={cn(head, 'w-[16%] text-right')}>Narx</TableHead>
                  <TableHead className={cn(head, 'w-11')}>
                    <span className="sr-only">Amallar</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((it, i) => {
                  const code = `#${num}-${String(i + 1).padStart(2, '0')}`
                  const [label, tone] = checkBadge(it)
                  const isSel = it.key === selected
                  return (
                    <TableRow
                      key={it.key}
                      data-state={isSel ? 'selected' : undefined}
                      onClick={() => setSelected(it.key)}
                      className="cursor-pointer border-[#F0F1F3] data-[state=selected]:bg-[#F3FAFB]"
                    >
                      <TableCell className={cell}>
                        <input
                          type="radio"
                          name="xim-item"
                          className="size-[18px] cursor-pointer accent-primary"
                          aria-label={`${code} tanlash`}
                          checked={isSel}
                          onChange={() => setSelected(it.key)}
                        />
                      </TableCell>
                      <TableCell className={cell}>
                        {it.name === 'Boshqa' || !(it.name in PRESETS) ? (
                          <Input
                            className={small}
                            value={it.name}
                            aria-label={`${code} nomi`}
                            onChange={(e) => update(it.key, { name: e.target.value })}
                            onClick={(e) => e.stopPropagation()}
                          />
                        ) : (
                          <div className="font-medium">
                            {code} · {it.name}
                          </div>
                        )}
                        <div className="text-sm text-muted-foreground">{it.note || 'Rang va mato kiritilmagan'}</div>
                      </TableCell>
                      <TableCell className={cell} onClick={(e) => e.stopPropagation()}>
                        <SimpleSelect
                          size="sm"
                          label={`${code} xizmati`}
                          options={SERVICES}
                          value={it.service}
                          onChange={(service) => update(it.key, { service })}
                        />
                      </TableCell>
                      <TableCell className={cell}>
                        <StatusBadge tone={tone}>{label}</StatusBadge>
                      </TableCell>
                      <TableCell className={cell}>{shelf(i)}</TableCell>
                      <TableCell className={cn(cell, 'text-right')} onClick={(e) => e.stopPropagation()}>
                        <Input
                          inputMode="numeric"
                          aria-label={`${code} narxi`}
                          value={it.price ? formatSum(it.price) : ''}
                          placeholder="0"
                          aria-invalid={errors.items && !it.price ? true : undefined}
                          className={cn(small, 'ml-auto w-28 text-right')}
                          onChange={(e) => update(it.key, { price: parseMoney(e.target.value) })}
                        />
                      </TableCell>
                      <TableCell className={cell} onClick={(e) => e.stopPropagation()}>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground hover:text-destructive"
                          aria-label={`${code} o'chirish`}
                          onClick={() => remove(it.key)}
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
        ) : (
          <div className="rounded-xl border border-dashed p-7 text-center text-[15px] text-muted-foreground">
            Yuqoridagi tugmalardan kiyim qo'shing
          </div>
        )}
        {errors.items && <FieldError>{errors.items}</FieldError>}
      </Card>

      {current && (
        <Card
          title={`Qabul tekshiruvi · #${num}-${String(currentIndex + 1).padStart(2, '0')}`}
          right={
            <StatusBadge tone={checkBadge(current)[1]}>
              {checkBadge(current)[0] === "Dog'" ? "Dog' bor" : checkBadge(current)[0]}
            </StatusBadge>
          }
          gap={18}
        >
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
            <div className="flex flex-col gap-2 rounded-xl border px-3.5 py-3">
              <Check checked={current.stain} onChange={(v) => update(current.key, { stain: v })}>
                Dog' bor
              </Check>
              {current.stain && (
                <Input
                  className={small}
                  aria-label="Dog' qayerda"
                  placeholder="Qayerda? (o'ng yeng…)"
                  value={current.stainWhere}
                  onChange={(e) => update(current.key, { stainWhere: e.target.value })}
                />
              )}
            </div>
            <div className="rounded-xl border px-3.5 py-3">
              <Check checked={current.torn} onChange={(v) => update(current.key, { torn: v })}>
                Yirtilgan joy bor
              </Check>
            </div>
            <div className="rounded-xl border px-3.5 py-3">
              <TextField
                label="Tugmalar"
                placeholder="masalan, 6 / 6 joyida"
                value={current.buttons}
                onChange={(buttons) => update(current.key, { buttons })}
                className="[&_input]:h-10 [&_input]:rounded-[10px] [&_input]:text-[15px]"
              />
            </div>
            <div className="rounded-xl border px-3.5 py-3">
              <Field label="Fermuar">
                <SimpleSelect
                  size="sm"
                  label="Fermuar"
                  options={ZIPPER}
                  value={current.zipper}
                  onChange={(zipper) => update(current.key, { zipper })}
                />
              </Field>
            </div>
            <div className="rounded-xl border px-3.5 py-3">
              <TextField
                label="Rang va mato"
                placeholder="To'q ko'k · jun"
                value={current.note}
                onChange={(note) => update(current.key, { note })}
                className="[&_input]:h-10 [&_input]:rounded-[10px] [&_input]:text-[15px]"
              />
            </div>
            <div className="rounded-xl border px-3.5 py-3">
              <Field label="Parvarish talabi">
                <SimpleSelect
                  size="sm"
                  label="Parvarish talabi"
                  options={CARE}
                  value={current.care}
                  onChange={(care) => update(current.key, { care })}
                />
              </Field>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-medium text-muted-foreground">Rasmlar</span>
            <Button
              variant="outline"
              onClick={() => toast("Kamera hozircha ulanmagan — rasmni tsex ilovasidan qo'shing")}
            >
              <Camera />
              Rasm qo'shish
            </Button>
          </div>
        </Card>
      )}
    </NewOrderShell>
  )
}
