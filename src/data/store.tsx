import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { ORDERS, type Direction, type Order } from './orders'

const STORAGE_KEY = 'tizum.orders.v1'

type OrdersCtx = {
  orders: Order[]
  addOrder: (order: Order) => void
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

  return <OrdersContext.Provider value={{ orders, addOrder, nextId, reset }}>{children}</OrdersContext.Provider>
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used inside <OrdersProvider>')
  return ctx
}
