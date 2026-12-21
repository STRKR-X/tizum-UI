import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { formatSum } from '@/lib/format'
import { CANCELLED, ORDERS, STATUS_BADGE, type Direction, type Order, type PayMethod } from './orders'

const STORAGE_KEY = 'tizum.orders.v1'

type OrdersCtx = {
  orders: Order[]
  addOrder: (order: Order) => void
  setStatus: (id: string, status: string, note?: string) => void
  addPayment: (id: string, amount: number, method: PayMethod) => void
  cancelOrder: (id: string, reason: string) => void
  nextId: (dir: Direction) => string
  reset: () => void
}

const OrdersContext = createContext<OrdersCtx | null>(null)

function load(): Order[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Order[]
  } catch {
    /* ignore broken storage */
  }
  return ORDERS
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
  }, [orders])

  const addOrder = useCallback((order: Order) => setOrders((list) => [order, ...list]), [])

  const update = useCallback((id: string, fn: (o: Order) => Order) => {
    setOrders((list) => list.map((o) => (o.id === id ? fn(o) : o)))
  }, [])

  const log = (o: Order, text: string) => [...(o.history ?? []), { at: new Date().toISOString(), text }]

  const setStatus = useCallback(
    (id: string, status: string, note?: string) =>
      update(id, (o) => ({
        ...o,
        status,
        badge: STATUS_BADGE[status] ?? 'b-gray',
        history: log(o, `Holat: ${o.status} → ${status}${note ? ` · ${note}` : ''}`),
      })),
    [update],
  )

  const addPayment = useCallback(
    (id: string, amount: number, method: PayMethod) =>
      update(id, (o) => {
        const paid = Math.min(amount, o.rest)
        return {
          ...o,
          rest: o.rest - paid,
          payments: [...(o.payments ?? []), { at: new Date().toISOString(), amount: paid, method }],
          history: log(o, `To'lov qabul qilindi: ${formatSum(paid)} so'm · ${method}`),
        }
      }),
    [update],
  )

  const cancelOrder = useCallback(
    (id: string, reason: string) =>
      update(id, (o) => ({
        ...o,
        status: CANCELLED,
        badge: STATUS_BADGE[CANCELLED],
        history: log(o, `Bekor qilindi${reason ? ` · ${reason}` : ''}`),
      })),
    [update],
  )

  /** Gilam and Ximchistka orders are numbered #1xxx, Cleaning orders #2xxx. */
  const nextId = useCallback(
    (dir: Direction) => {
      const prefix = dir === 'Cleaning' ? 2000 : 1000
      const nums = orders.map((o) => Number(o.id.replace(/\D/g, ''))).filter((n) => n >= prefix && n < prefix + 1000)
      return '#' + (nums.length ? Math.max(...nums) + 1 : prefix + 1)
    },
    [orders],
  )

  const reset = useCallback(() => setOrders(ORDERS), [])

  return (
    <OrdersContext.Provider value={{ orders, addOrder, setStatus, addPayment, cancelOrder, nextId, reset }}>
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used inside <OrdersProvider>')
  return ctx
}
