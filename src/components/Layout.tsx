import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Banknote, ClipboardList, Factory, House, LogOut, MessageSquare, Settings, Shirt, Sparkles, Truck, UserRound, Users,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/Avatar'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import LogoutModal from './LogoutModal'
import { Brand } from './Brand'

type NavItem = { to: string; label: string; icon: LucideIcon; match?: string[] }

const MAIN_NAV: NavItem[] = [
  { to: '/', label: 'Korxona boshqaruvi', icon: House },
  { to: '/buyurtmalar', label: 'Buyurtmalar', icon: ClipboardList, match: ['/buyurtmalar', '/gilam'] },
  { to: '/tsex', label: 'Tsex', icon: Factory },
  { to: '/yetkazish', label: 'Yetkazish', icon: Truck },
  { to: '/mijozlar', label: 'Mijozlar', icon: Users },
  { to: '/kassa', label: 'Kassa', icon: Banknote },
  { to: '/xodimlar', label: 'Xodimlar', icon: UserRound },
  { to: '/sms', label: 'SMS', icon: MessageSquare },
]

const DIR_NAV: NavItem[] = [
  { to: '/ximchistka', label: 'Ximchistka', icon: Shirt },
  { to: '/cleaning', label: 'Cleaning', icon: Sparkles },
  { to: '/sozlamalar', label: 'Sozlamalar', icon: Settings },
]

function isActive(item: NavItem, pathname: string) {
  if (item.to === '/') return pathname === '/'
  return (item.match ?? [item.to]).some((p) => pathname === p || pathname.startsWith(p + '/'))
}

function NavList({ items }: { items: NavItem[] }) {
  const { pathname } = useLocation()
  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const active = isActive(item, pathname)
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex min-h-11 items-center gap-3.5 rounded-[10px] px-3.5 py-2.5 text-base text-slate-800 no-underline transition-colors hover:bg-muted hover:text-foreground hover:no-underline',
              active && 'bg-accent font-medium text-accent-foreground hover:bg-accent hover:text-accent-foreground',
            )}
          >
            <Icon className="size-5 shrink-0" strokeWidth={1.7} />
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

export default function Layout() {
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <div className="relative flex min-h-screen flex-wrap bg-background">
      <aside className="sticky top-0 flex h-screen max-w-[300px] flex-[1_1_260px] flex-col gap-1.5 overflow-y-auto border-r border-[#ECEEF1] px-4 pt-6 pb-5">
        <NavLink to="/" aria-label="Bosh sahifa" className="block px-3.5 pt-1.5 pb-5 no-underline">
          <Brand tone="dark" height={22} />
        </NavLink>
        <NavList items={MAIN_NAV} />
        <span className="px-3.5 pt-[18px] pb-1.5 text-[13px] font-semibold text-muted-foreground">Yo'nalishlar</span>
        <NavList items={DIR_NAV} />

        <div className="mt-auto">
          <Separator className="mb-[18px] bg-[#ECEEF1]" />
          <div className="flex items-center gap-3 px-2">
            <Avatar name="Bobur Tursunov" className="size-11 text-[15px]" />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-base font-semibold">Bobur Tursunov</span>
              <span className="text-sm text-muted-foreground">Rahbar</span>
            </div>
            <Button variant="ghost" size="icon" aria-label="Chiqish" className="text-muted-foreground" onClick={() => setLogoutOpen(true)}>
              <LogOut className="size-5" strokeWidth={1.7} />
            </Button>
          </div>
        </div>
      </aside>
      <Outlet />
      <LogoutModal open={logoutOpen} onOpenChange={setLogoutOpen} />
    </div>
  )
}
