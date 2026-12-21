import {
  Children, cloneElement, createContext, isValidElement, useCallback, useContext, useEffect, useRef, useState,
  type CSSProperties, type ReactElement, type ReactNode,
} from 'react'
import { useNavigate } from 'react-router-dom'

/* ---------- Toast ---------- */

type ToastKind = 'ok' | 'error'
type ToastCtx = (message: string, kind?: ToastKind) => void
const ToastContext = createContext<ToastCtx>(() => {})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<{ id: number; message: string; kind: ToastKind }[]>([])
  const nextId = useRef(0)
  const show = useCallback((message: string, kind: ToastKind = 'ok') => {
    const id = ++nextId.current
    setItems((list) => [...list, { id, message, kind }])
    setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), 2600)
  }, [])
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" style={{ position: 'fixed', right: 24, bottom: 24, display: 'flex', flexDirection: 'column', gap: 10, zIndex: 100 }}>
        {items.map((t) => (
          <div key={t.id} className={'toast' + (t.kind === 'error' ? ' toast-error' : '')} role={t.kind === 'error' ? 'alert' : undefined}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              {t.kind === 'error' ? <path d="M12 8v5M12 16.5v.5M12 3l10 18H2z" /> : <path d="M5 12l5 5L20 7" />}
            </svg>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)

/** Returns a click-handler factory: act('Saqlash') -> shows a toast for that action. */
export function useAct() {
  const toast = useToast()
  return (label: string) => (e?: { preventDefault(): void }) => {
    e?.preventDefault()
    toast(`${label} — bajarildi`)
  }
}

/* ---------- Seg (segmented control) ---------- */

export function Seg({ items, defaultIndex = 0, onChange, style, className }: {
  items: ReactNode[]; defaultIndex?: number; onChange?: (i: number) => void; style?: CSSProperties; className?: string
}) {
  const [value, setValue] = useState(defaultIndex)
  return (
    <div className={'seg' + (className ? ' ' + className : '')} style={style} role="tablist">
      {items.map((item, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === value}
          className={i === value ? 'on' : ''}
          onClick={() => { setValue(i); onChange?.(i) }}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

/* ---------- ChipGroup / Chip ---------- */

type ChipCtx = { isOn: (v: string) => boolean; toggle: (v: string) => void }
const ChipContext = createContext<ChipCtx | null>(null)

export function ChipGroup({ as: Tag = 'div', multi = false, defaultOn = [], onChange, children, ...rest }: {
  as?: 'div' | 'span' | 'section'; multi?: boolean; defaultOn?: string[]; onChange?: (on: string[]) => void
  children: ReactNode; style?: CSSProperties; className?: string
}) {
  const [on, setOn] = useState<string[]>(defaultOn)
  const toggle = (v: string) => {
    const next = multi ? (on.includes(v) ? on.filter((x) => x !== v) : [...on, v]) : [v]
    setOn(next)
    onChange?.(next)
  }
  return (
    <ChipContext.Provider value={{ isOn: (v) => on.includes(v), toggle }}>
      <Tag {...rest}>{children}</Tag>
    </ChipContext.Provider>
  )
}

export function Chip({ value, disabled, className = '', children, style, onClick }: {
  value: string; disabled?: boolean; className?: string; children: ReactNode; style?: CSSProperties; onClick?: () => void
}) {
  const ctx = useContext(ChipContext)
  const on = ctx?.isOn(value) ?? false
  return (
    <button
      type="button"
      className={['chip', className, on ? 'on' : '', disabled ? 'off' : ''].filter(Boolean).join(' ')}
      aria-pressed={on}
      disabled={disabled}
      style={style}
      onClick={() => { ctx?.toggle(value); onClick?.() }}
    >
      {children}
    </button>
  )
}

/* ---------- Switch ---------- */

export function Switch({ defaultOn = false, label, onChange }: { defaultOn?: boolean; label?: string; onChange?: (on: boolean) => void }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className={'sw' + (on ? ' on' : '')}
      style={{ border: 0, padding: 0, cursor: 'pointer' }}
      onClick={() => { setOn(!on); onChange?.(!on) }}
    />
  )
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
        const el = child as ReactElement<{ className?: string; onClick?: () => void; style?: CSSProperties }>
        return cloneElement(el, {
          className: idx === sel ? 'sel' : undefined,
          onClick: () => setSel(idx),
          style: { ...el.props.style, cursor: 'pointer' },
        })
      })}
    </tbody>
  )
}

/* ---------- New order menu ---------- */

export function NewOrderButton({ className = 'btn', style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])
  const go = (to: string) => () => { setOpen(false); navigate(to) }
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button type="button" className={className} style={style} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {children}
      </button>
      {open && (
        <div role="menu" className="menu">
          <button role="menuitem" onClick={go('/gilam/yangi')}><span className="dot" style={{ background: '#0F7C8F' }} />Gilam</button>
          <button role="menuitem" onClick={go('/ximchistka/yangi')}><span className="dot" style={{ background: '#7C4DDB' }} />Ximchistka</button>
          <button role="menuitem" onClick={go('/cleaning/yangi')}><span className="dot" style={{ background: '#2F6FE4' }} />Cleaning</button>
        </div>
      )}
    </div>
  )
}
