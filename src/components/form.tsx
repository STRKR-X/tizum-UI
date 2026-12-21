import { useState, type ReactNode } from 'react'
import { findClients, initials, type Client } from '../data/clients'
import { formatSum, parseMoney } from '../lib/format'

/* ---------- Page shell for the new-order forms ---------- */

export function NewOrderShell({ subtitle, headerRight, aside, children, footnote }: {
  subtitle: string; headerRight?: ReactNode; aside: ReactNode; children: ReactNode; footnote?: ReactNode
}) {
  return (
    <main style={{ flex: '999 1 600px', minWidth: 0, padding: '32px 40px 40px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h1 style={{ margin: 0, fontSize: 34, fontWeight: 700, letterSpacing: '-0.01em' }}>Yangi buyurtma</h1>
          <span className="muted" style={{ fontSize: 17 }}>{subtitle}</span>
        </div>
        {headerRight}
      </header>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        <div style={{ flex: '999 1 560px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>{children}</div>
        <aside className="card" style={{ flex: '1 1 320px', maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 18, position: 'sticky', top: 24 }}>
          {aside}
        </aside>
      </div>
      {footnote && <span className="muted" style={{ fontSize: 15 }}>{footnote}</span>}
    </main>
  )
}

export function Card({ title, right, children, gap = 16 }: { title: ReactNode; right?: ReactNode; children: ReactNode; gap?: number }) {
  return (
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap }}>
      <div className="row">
        <h2 className="h2">{title}</h2>
        {right}
      </div>
      {children}
    </section>
  )
}

/* ---------- Summary rows ---------- */

export function SummaryLines({ lines }: { lines: [ReactNode, ReactNode][] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', fontSize: 15 }}>
      {lines.map(([k, v], i) => (
        <div key={i} className="row" style={{ padding: '10px 0', borderBottom: i < lines.length - 1 ? '1px solid #F0F1F3' : undefined }}>
          <span className="muted">{k}</span>
          <span style={{ fontWeight: 500, textAlign: 'right' }}>{v}</span>
        </div>
      ))}
    </div>
  )
}

export function TotalRow({ label = 'Jami', value }: { label?: string; value: number }) {
  return (
    <div className="row" style={{ borderTop: '1px solid #E5E7EB', paddingTop: 14 }}>
      <span style={{ fontSize: 18, fontWeight: 600 }}>{label}</span>
      <span style={{ fontSize: 24, fontWeight: 700 }}>{formatSum(value)} so'm</span>
    </div>
  )
}

/* ---------- Inputs ---------- */

export function MoneyField({ label, value, onChange, disabled, max }: {
  label: string; value: number; onChange: (n: number) => void; disabled?: boolean; max?: number
}) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span className="lbl">{label}</span>
      <span className="field" style={disabled ? { background: '#F9FAFB' } : undefined}>
        <input
          inputMode="numeric"
          disabled={disabled}
          value={value ? formatSum(value) : ''}
          placeholder="0"
          onChange={(e) => {
            const n = parseMoney(e.target.value)
            onChange(max !== undefined ? Math.min(n, max) : n)
          }}
        />
        <span className="muted">so'm</span>
      </span>
    </label>
  )
}

export function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, cursor: 'pointer' }}>
      <input type="checkbox" className="chk" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {children}
    </label>
  )
}

/** Controlled chip row: one value (or several with multi). */
export function ChipSelect<T extends string>({ options, value, onChange, disabled = [], render }: {
  options: readonly T[]; value: T; onChange: (v: T) => void; disabled?: readonly T[]; render?: (v: T) => ReactNode
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      {options.map((o) => {
        const off = disabled.includes(o)
        return (
          <button
            key={o}
            type="button"
            className={'chip' + (o === value ? ' on' : '') + (off ? ' off' : '')}
            aria-pressed={o === value}
            disabled={off}
            onClick={() => onChange(o)}
          >
            {render ? render(o) : o}
          </button>
        )
      })}
    </div>
  )
}

export function SegSelect<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="tablist">
      {options.map((o) => (
        <button key={o} type="button" role="tab" aria-selected={o === value} className={o === value ? 'on' : ''} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  )
}

/* ---------- Client picker ---------- */

export type ClientDraft = { name: string; phone: string; address: string; known?: Client }

export const emptyClient: ClientDraft = { name: '', phone: '', address: '' }

export function ClientPicker({ value, onChange, withAddress, error }: {
  value: ClientDraft; onChange: (c: ClientDraft) => void; withAddress?: boolean; error?: string
}) {
  const [query, setQuery] = useState('')
  const [isNew, setIsNew] = useState(false)
  const matches = findClients(query).slice(0, 5)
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
  const clear = () => { onChange(emptyClient); setIsNew(false) }

  return (
    <Card
      title="Mijoz"
      right={
        chosen || isNew
          ? <button type="button" className="linklike" onClick={clear}>O'zgartirish</button>
          : <button type="button" className="linklike" onClick={startNew}>+ Yangi mijoz</button>
      }
    >
      {!chosen && !isNew && (
        <div style={{ position: 'relative' }}>
          <label className="field">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <span className="sr">Telefon yoki ism bo'yicha qidirish</span>
            <input autoFocus placeholder="Telefon yoki ism bo'yicha qidirish" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          {query.trim() && (
            <div className="menu" style={{ left: 0, right: 0 }} role="listbox">
              {matches.map((c) => (
                <button key={c.phone} type="button" role="option" aria-selected={false} onClick={() => choose(c)}>
                  <span className="av" style={{ width: 32, height: 32, fontSize: 12 }}>{initials(c.name)}</span>
                  <span style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 500 }}>{c.name}</span>
                    <span className="muted" style={{ fontSize: 13 }}>{c.phone}</span>
                  </span>
                </button>
              ))}
              <button type="button" onClick={startNew} style={{ color: 'var(--accent)', fontWeight: 500 }}>
                + Yangi mijoz{query.trim() ? `: ${query.trim()}` : ''}
              </button>
            </div>
          )}
          {error && <span className="err" style={{ display: 'block', marginTop: 6 }}>{error}</span>}
        </div>
      )}

      {chosen && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <div className="av" style={{ width: 44, height: 44, fontSize: 15 }}>{initials(chosen.name)}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
            <span style={{ fontWeight: 600, fontSize: 16 }}>{chosen.name}</span>
            <span className="muted" style={{ fontSize: 14 }}>{chosen.phone} · {chosen.address}{chosen.telegram ? ' · Telegram ulangan' : ''}</span>
          </div>
          <span className="badge b-teal">{chosen.orders} ta buyurtma</span>
          {chosen.debt > 0
            ? <span className="badge b-red">Qarz {formatSum(chosen.debt)}</span>
            : <span className="badge b-green">Qarz yo'q</span>}
        </div>
      )}

      {isNew && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span className="lbl">Ism familiya</span>
            <span className="field"><input autoFocus value={value.name} onChange={(e) => onChange({ ...value, name: e.target.value })} placeholder="Masalan, Dilshod Rahimov" /></span>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span className="lbl">Telefon</span>
            <span className="field"><input inputMode="tel" value={value.phone} onChange={(e) => onChange({ ...value, phone: e.target.value })} placeholder="+998 90 000 00 00" /></span>
          </label>
          {error && <span className="err" style={{ gridColumn: '1 / -1' }}>{error}</span>}
        </div>
      )}

      {withAddress && (chosen || isNew) && (
        <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="lbl">Manzil va mo'ljal</span>
          <span className="field"><input value={value.address} onChange={(e) => onChange({ ...value, address: e.target.value })} placeholder="Ko'cha, uy, xonadon · mo'ljal" /></span>
        </label>
      )}
    </Card>
  )
}

/** Validates the client part of a form; returns an error message or ''. */
export function clientError(c: ClientDraft) {
  if (!c.name.trim()) return 'Mijozni tanlang yoki yangi mijoz ismini kiriting'
  if (!c.known && c.phone.replace(/\D/g, '').length < 9) return 'Telefon raqamini to\'liq kiriting'
  return ''
}
