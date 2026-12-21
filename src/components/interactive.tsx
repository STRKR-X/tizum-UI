/**
 * App-level interactive building blocks on top of shadcn/ui.
 * Used by all pages.
 */
import {
  Children, cloneElement, createContext, isValidElement, useCallback, useContext, useState,
  type CSSProperties, type ReactElement, type ReactNode,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { cva } from 'class-variance-authority'
import { ChevronDown } from 'lucide-react'
import { toast as sonner } from 'sonner'
import { cn } from '@/lib/utils'
import { Toaster } from '@/components/ui/sonner'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Toggle } from '@/components/ui/toggle'
import { Switch as UiSwitch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/* ---------- Toast (sonner) ---------- */

type ToastKind = 'ok' | 'error'

export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster richColors closeButton duration={2600} />
    </>
  )
}

export function useToast() {
  return useCallback((message: string, kind: ToastKind = 'ok') => {
    if (kind === 'error') sonner.error(message)
    else sonner.success(message)
  }, [])
}

/** Returns a click-handler factory: act('Saqlash') -> shows a toast for that action. */
export function useAct() {
  const toast = useToast()
  return (label: string) => (e?: { preventDefault(): void }) => {
    e?.preventDefault()
    toast(`${label} — bajarildi`)
  }
}

/* ---------- Seg (segmented control) → shadcn Tabs ---------- */

export function Seg({ items, defaultIndex = 0, value, onChange, style, className }: {
  items: ReactNode[]; defaultIndex?: number; value?: number; onChange?: (i: number) => void
  style?: CSSProperties; className?: string
}) {
  const [inner, setInner] = useState(defaultIndex)
  const current = value ?? inner
  return (
    <Tabs
      value={String(current)}
      onValueChange={(v) => { setInner(Number(v)); onChange?.(Number(v)) }}
      className={cn('gap-0', className)}
      style={style}
    >
      <TabsList className="h-auto w-full justify-start gap-1 rounded-[14px] bg-secondary p-[5px]">
        {items.map((item, i) => (
          <TabsTrigger
            key={i}
            value={String(i)}
            className="h-11 flex-1 cursor-pointer rounded-[10px] border-0 px-5 text-base font-normal text-muted-foreground data-[state=active]:font-medium data-[state=active]:text-foreground data-[state=active]:shadow-sm"
          >
            {item}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

/* ---------- ChipGroup / Chip → shadcn Toggle ---------- */

export const chipVariants = cva(
  'h-auto min-h-11 cursor-pointer gap-2 rounded-full border border-border bg-background px-[18px] py-[9px] text-[15px] font-normal text-foreground shadow-none hover:border-slate-300 hover:bg-background hover:text-foreground data-[state=on]:border-brand-ring data-[state=on]:bg-brand-soft data-[state=on]:font-medium data-[state=on]:text-primary disabled:bg-muted/50 disabled:text-slate-400 disabled:line-through disabled:opacity-100',
)

type ChipCtx = { isOn: (v: string) => boolean; toggle: (v: string) => void }
const ChipContext = createContext<ChipCtx | null>(null)

export function ChipGroup({ as: Tag = 'div', multi = false, defaultOn = [], value, onChange, children, ...rest }: {
  as?: 'div' | 'span' | 'section'; multi?: boolean; defaultOn?: string[]; value?: string[]
  onChange?: (on: string[]) => void; children: ReactNode; style?: CSSProperties; className?: string
}) {
  const [inner, setInner] = useState<string[]>(defaultOn)
  const on = value ?? inner
  const toggle = (v: string) => {
    const next = multi ? (on.includes(v) ? on.filter((x) => x !== v) : [...on, v]) : [v]
    setInner(next)
    onChange?.(next)
  }
  return (
    <ChipContext.Provider value={{ isOn: (v) => on.includes(v), toggle }}>
      <Tag role="group" {...rest}>{children}</Tag>
    </ChipContext.Provider>
  )
}

export function Chip({ value, disabled, className, children, style, onClick }: {
  value: string; disabled?: boolean; className?: string; children: ReactNode; style?: CSSProperties; onClick?: () => void
}) {
  const ctx = useContext(ChipContext)
  return (
    <Toggle
      pressed={ctx?.isOn(value) ?? false}
      onPressedChange={() => { ctx?.toggle(value); onClick?.() }}
      disabled={disabled}
      style={style}
      className={cn(chipVariants(), className)}
    >
      {children}
    </Toggle>
  )
}

/* ---------- Switch → shadcn Switch ---------- */

export function Switch({ defaultOn = false, label, onChange }: { defaultOn?: boolean; label?: string; onChange?: (on: boolean) => void }) {
  return <UiSwitch defaultChecked={defaultOn} aria-label={label} onCheckedChange={onChange} className="cursor-pointer" />
}

/* ---------- Selectable table body ---------- */

export function SelTbody({ defaultIndex = -1, children }: { defaultIndex?: number; children: ReactNode }) {
  const [sel, setSel] = useState(defaultIndex)
  let i = -1
  return (
    <tbody>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child
        const idx = ++i
        const el = child as ReactElement<{ className?: string; onClick?: () => void; style?: CSSProperties; 'aria-selected'?: boolean }>
        return cloneElement(el, {
          className: cn(el.props.className, idx === sel && 'bg-[#F3FAFB] hover:bg-[#F3FAFB]'),
          'aria-selected': idx === sel,
          onClick: () => setSel(idx),
          style: { ...el.props.style, cursor: 'pointer' },
        })
      })}
    </tbody>
  )
}

/* ---------- New order menu → shadcn DropdownMenu ---------- */

const NEW_ORDER_ITEMS = [
  { to: '/gilam/yangi', label: 'Gilam', color: 'bg-dir-gilam' },
  { to: '/ximchistka/yangi', label: 'Ximchistka', color: 'bg-dir-xim' },
  { to: '/cleaning/yangi', label: 'Cleaning', color: 'bg-dir-cleaning' },
]

export function NewOrderButton({ className, size = 'lg', variant = 'default', children }: {
  className?: string; size?: 'default' | 'lg'; variant?: 'default' | 'outline'; children: ReactNode
}) {
  const navigate = useNavigate()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size={size} variant={variant} className={className}>
          {children}
          <ChevronDown className="opacity-80" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52 rounded-[14px] p-1.5">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Yo'nalish</DropdownMenuLabel>
        {NEW_ORDER_ITEMS.map((it) => (
          <DropdownMenuItem key={it.to} onSelect={() => navigate(it.to)} className="cursor-pointer gap-2.5 rounded-[10px] px-3 py-2.5 text-[15px]">
            <span className={cn('size-2 rounded-full', it.color)} />
            {it.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
