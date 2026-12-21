import { useId, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/Avatar'
import { Seg, chipVariants } from '@/components/interactive'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card as UiCard } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { findClients, phoneKey, type Client } from '@/data/clients'
import { CANCELLED, type Order } from '@/data/orders'
import { useOrders } from '@/data/store'
import { formatSum, parseMoney } from '@/lib/format'

/* ---------- Page shell for the new-order forms ---------- */

export function NewOrderShell({
  subtitle,
  headerRight,
  aside,
  children,
  footnote,
}: {
  subtitle: string
  headerRight?: ReactNode
  aside: ReactNode
  children: ReactNode
  footnote?: ReactNode
}) {
  return (
    <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-[34px] font-bold tracking-tight">Yangi buyurtma</h1>
          <span className="text-[17px] text-muted-foreground">{subtitle}</span>
        </div>
        {headerRight}
      </header>
      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">{children}</div>
        <UiCard className="sticky top-6 max-w-[400px] flex-[1_1_320px] gap-[18px] rounded-[18px] p-6 shadow-none">
          {aside}
        </UiCard>
      </div>
      {footnote && <span className="text-[15px] text-muted-foreground">{footnote}</span>}
    </main>
  )
}

/** Section card with a title row. */
export function Card({
  title,
  right,
  children,
  gap = 16,
}: {
  title: ReactNode
  right?: ReactNode
  children: ReactNode
  gap?: number
}) {
  return (
    <UiCard className="rounded-[18px] p-6 shadow-none" style={{ gap }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-semibold">{title}</h2>
        {right}
      </div>
      {children}
    </UiCard>
  )
}

/* ---------- Summary rows ---------- */

export function SummaryLines({ lines }: { lines: [ReactNode, ReactNode][] }) {
  return (
    <div className="flex flex-col text-[15px]">
      {lines.map(([k, v], i) => (
        <div
          key={i}
          className={cn(
            'flex items-center justify-between gap-3 py-2.5',
            i < lines.length - 1 && 'border-b border-[#F0F1F3]',
          )}
        >
          <span className="text-muted-foreground">{k}</span>
          <span className="text-right font-medium">{v}</span>
        </div>
      ))}
    </div>
  )
}

export function TotalRow({ label = 'Jami', value }: { label?: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t pt-3.5">
      <span className="text-lg font-semibold">{label}</span>
      <span className="text-2xl font-bold">{formatSum(value)} so'm</span>
    </div>
  )
}

/* ---------- Inputs ---------- */

export const inputClass = 'h-12 rounded-xl px-4 text-base md:text-base shadow-none'

/** Label above a control: the form field used across the app. */
export function Field({
  label,
  children,
  htmlFor,
  className,
}: {
  label: ReactNode
  children: ReactNode
  htmlFor?: string
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={htmlFor} className="text-[13px] font-medium text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  )
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  inputMode,
  autoFocus,
  invalid,
  className,
}: {
  label: ReactNode
  value: string
  onChange: (v: string) => void
  placeholder?: string
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']
  autoFocus?: boolean
  invalid?: boolean
  className?: string
}) {
  const id = useId()
  return (
    <Field label={label} htmlFor={id} className={className}>
      <Input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        autoFocus={autoFocus}
        aria-invalid={invalid || undefined}
        className={inputClass}
      />
    </Field>
  )
}

/** Input with a trailing unit (so'm, m², …). */
export function UnitInput({ unit, className, ...props }: React.ComponentProps<typeof Input> & { unit: ReactNode }) {
  return (
    <div className="relative">
      <Input {...props} className={cn(inputClass, 'pr-14', className)} />
      <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground">
        {unit}
      </span>
    </div>
  )
}

export function MoneyField({
  label,
  value,
  onChange,
  disabled,
  max,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  disabled?: boolean
  max?: number
}) {
  const id = useId()
  return (
    <Field label={label} htmlFor={id}>
      <UnitInput
        id={id}
        unit="so'm"
        inputMode="numeric"
        disabled={disabled}
        value={value ? formatSum(value) : ''}
        placeholder="0"
        className="disabled:bg-muted/50 disabled:opacity-100"
        onChange={(e) => {
          const n = parseMoney(e.target.value)
          onChange(max !== undefined ? Math.min(n, max) : n)
        }}
      />
    </Field>
  )
}

export function Check({
  checked,
  onChange,
  children,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  children: ReactNode
}) {
  const id = useId()
  return (
    <div className="flex items-center gap-2.5">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(v) => onChange(v === true)}
        className="size-5 cursor-pointer"
      />
      <Label htmlFor={id} className="cursor-pointer text-[15px] font-normal">
        {children}
      </Label>
    </div>
  )
}

/** A chip-styled button (for actions such as "+ Gilam qo'shish"). */
export function ChipButton({ className, ...props }: React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        'inline-flex items-center justify-center outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
        chipVariants(),
        className,
      )}
    />
  )
}

/** Controlled chip row with one selected value. */
export function ChipSelect<T extends string>({
  options,
  value,
  onChange,
  disabled = [],
  render,
}: {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  disabled?: readonly T[]
  render?: (v: T) => ReactNode
}) {
  return (
    <div role="radiogroup" className="flex flex-wrap gap-2.5">
      {options.map((o) => (
        <ChipButton
          key={o}
          role="radio"
          aria-checked={o === value}
          data-state={o === value ? 'on' : 'off'}
          disabled={disabled.includes(o)}
          onClick={() => onChange(o)}
          className="disabled:pointer-events-none"
        >
          {render ? render(o) : o}
        </ChipButton>
      ))}
    </div>
  )
}

export function SegSelect<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
}) {
  return <Seg items={[...options]} value={options.indexOf(value)} onChange={(i) => onChange(options[i])} />
}

export function FieldError({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span role="alert" className={cn('text-sm font-medium text-destructive', className)}>
      {children}
    </span>
  )
}

/* ---------- Client picker ---------- */

export type ClientDraft = { name: string; phone: string; address: string; known?: Client }

export const emptyClient: ClientDraft = { name: '', phone: '', address: '' }

export function ClientPicker({
  value,
  onChange,
  withAddress,
  error,
}: {
  value: ClientDraft
  onChange: (c: ClientDraft) => void
  withAddress?: boolean
  error?: string
}) {
  const [query, setQuery] = useState('')
  const [isNew, setIsNew] = useState(false)
  const { clients, orders } = useOrders()
  const matches = findClients(clients, query).slice(0, 5)
  const chosen = value.known

  const choose = (c: Client) => {
    onChange({ name: c.name, phone: c.phone, address: c.address, known: c })
    setQuery('')
    setIsNew(false)
  }
  const startNew = () => {
    const isPhone = /\d{3}/.test(query)
    onChange({ name: isPhone ? '' : query, phone: isPhone ? query : '', address: '' })
    setIsNew(true)
    setQuery('')
  }
  const clear = () => {
    onChange(emptyClient)
    setIsNew(false)
  }

  return (
    <Card
      title="Mijoz"
      right={
        chosen || isNew ? (
          <Button variant="link" className="h-auto p-0 text-[15px]" onClick={clear}>
            O'zgartirish
          </Button>
        ) : (
          <Button variant="link" className="h-auto p-0 text-[15px]" onClick={startNew}>
            <Plus />
            Yangi mijoz
          </Button>
        )
      }
    >
      {!chosen && !isNew && (
        <div className="flex flex-col gap-1.5">
          <Command shouldFilter={false} className="relative overflow-visible bg-transparent">
            <div
              className={cn(
                'rounded-xl border [&_[data-slot=command-input-wrapper]]:h-12 [&_[data-slot=command-input-wrapper]]:border-0 [&_[data-slot=command-input-wrapper]]:px-4',
                error && 'border-destructive',
              )}
            >
              <CommandInput
                autoFocus
                value={query}
                onValueChange={setQuery}
                aria-invalid={error ? true : undefined}
                placeholder="Telefon yoki ism bo'yicha qidirish"
                className="h-12 text-base"
              />
            </div>
            {query.trim() && (
              <CommandList className="absolute top-[calc(100%+8px)] right-0 left-0 z-20 rounded-[14px] border bg-popover p-1.5 shadow-lg">
                <CommandGroup className="p-0">
                  {matches.map((c) => (
                    <CommandItem
                      key={c.phone}
                      value={c.phone}
                      onSelect={() => choose(c)}
                      className="cursor-pointer gap-3 rounded-[10px] px-3 py-2"
                    >
                      <Avatar name={c.name} className="size-8 text-xs" />
                      <span className="flex flex-col">
                        <span className="text-[15px] font-medium">{c.name}</span>
                        <span className="text-[13px] text-muted-foreground">{c.phone}</span>
                      </span>
                    </CommandItem>
                  ))}
                  <CommandItem
                    value="__new"
                    onSelect={startNew}
                    className="cursor-pointer rounded-[10px] px-3 py-2.5 text-[15px] font-medium text-primary data-[selected=true]:text-primary"
                  >
                    <Plus className="text-primary" />
                    Yangi mijoz: {query.trim()}
                  </CommandItem>
                </CommandGroup>
                <CommandEmpty className="hidden" />
              </CommandList>
            )}
          </Command>
          {error && <FieldError>{error}</FieldError>}
        </div>
      )}

      {chosen && (
        <div className="flex flex-wrap items-center gap-3.5">
          <Avatar name={chosen.name} className="size-11 text-[15px]" />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-base font-semibold">{chosen.name}</span>
            <span className="text-sm text-muted-foreground">
              {chosen.phone} · {chosen.address}
              {chosen.telegram ? ' · Telegram ulangan' : ''}
            </span>
          </div>
          <KnownClientBadges client={chosen} orders={orders} />
        </div>
      )}

      {isNew && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
          <TextField
            label="Ism familiya"
            autoFocus
            value={value.name}
            onChange={(name) => onChange({ ...value, name })}
            placeholder="Masalan, Dilshod Rahimov"
          />
          <TextField
            label="Telefon"
            inputMode="tel"
            value={value.phone}
            onChange={(phone) => onChange({ ...value, phone })}
            placeholder="+998 90 000 00 00"
          />
          {error && <FieldError className="col-span-full">{error}</FieldError>}
        </div>
      )}

      {withAddress && (chosen || isNew) && (
        <TextField
          label="Manzil va mo'ljal"
          value={value.address}
          onChange={(address) => onChange({ ...value, address })}
          placeholder="Ko'cha, uy, xonadon · mo'ljal"
        />
      )}
    </Card>
  )
}

function KnownClientBadges({ client, orders }: { client: Client; orders: Order[] }) {
  const own = orders.filter((o) => phoneKey(o.phone) === phoneKey(client.phone) && o.status !== CANCELLED)
  const debt = own.reduce((s, o) => s + o.rest, 0)
  return (
    <>
      <Badge variant="brand">{own.length} ta buyurtma</Badge>
      {debt > 0 ? <Badge variant="danger">Qarz {formatSum(debt)}</Badge> : <Badge variant="success">Qarz yo'q</Badge>}
    </>
  )
}

/** Validates the client part of a form; returns an error message or ''. */
export function clientError(c: ClientDraft) {
  if (!c.name.trim()) return 'Mijozni tanlang yoki yangi mijoz ismini kiriting'
  if (!c.known && c.phone.replace(/\D/g, '').length < 9) return "Telefon raqamini to'liq kiriting"
  return ''
}

/** shadcn Select for a plain list of string options. size="sm" fits table cells. */
export function SimpleSelect<T extends string>({
  value,
  onChange,
  options,
  label,
  size = 'lg',
  className,
}: {
  value: T
  onChange: (v: T) => void
  options: readonly T[]
  label: string
  size?: 'sm' | 'lg'
  className?: string
}) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as T)}>
      <SelectTrigger
        aria-label={label}
        className={cn(
          'w-full shadow-none',
          size === 'lg'
            ? 'rounded-xl px-4 text-base data-[size=default]:h-12'
            : 'rounded-[10px] text-[15px] data-[size=default]:h-10',
          className,
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
