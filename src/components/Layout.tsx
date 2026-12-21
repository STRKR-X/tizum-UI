import { useState, type ReactNode } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import LogoutModal from './LogoutModal'

type NavItem = { to: string; label: string; icon: ReactNode; match?: string[] }

const svg = (children: ReactNode) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    {children}
  </svg>
)

const MAIN_NAV: NavItem[] = [
  { to: '/', label: 'Korxona boshqaruvi', icon: svg(<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />) },
  {
    to: '/buyurtmalar', label: 'Buyurtmalar', match: ['/buyurtmalar', '/gilam'],
    icon: svg(<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></>),
  },
  { to: '/tsex', label: 'Tsex', icon: svg(<><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="13" r="4" /><path d="M8 7h.01M11 7h.01" /></>) },
  { to: '/yetkazish', label: 'Yetkazish', icon: svg(<><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>) },
  { to: '/mijozlar', label: 'Mijozlar', icon: svg(<><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-6M22 20c0-3-2-5-5-5" /></>) },
  { to: '/kassa', label: 'Kassa', icon: svg(<><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h3" /></>) },
  { to: '/xodimlar', label: 'Xodimlar', icon: svg(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>) },
  { to: '/sms', label: 'SMS', icon: svg(<path d="M4 5h16v11H9l-5 4z" />) },
]

const DIR_NAV: NavItem[] = [
  { to: '/ximchistka', label: 'Ximchistka', icon: svg(<><path d="M20 12l-8 8-9-9V3h8z" /><circle cx="7.5" cy="7.5" r="1.5" /></>) },
  {
    to: '/cleaning', label: 'Cleaning',
    icon: svg(<path d="M5 6c0-1.5 1.5-3 4-3s3 1.5 3 3-1 2-3 3-3 2-3 3.5S7.5 15 9 15h9M14 21H6c-1.5 0-2-1-2-2s.5-2 2-2h12" />),
  },
  {
    to: '/sozlamalar', label: 'Sozlamalar',
    icon: svg(<><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></>),
  },
]

function isActive(item: NavItem, pathname: string) {
  const prefixes = item.match ?? [item.to]
  if (item.to === '/') return pathname === '/'
  return prefixes.some((p) => pathname === p || pathname.startsWith(p + '/'))
}

function NavList({ items }: { items: NavItem[] }) {
  const { pathname } = useLocation()
  return (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {items.map((item) => (
        <NavLink key={item.to} to={item.to} className={() => 'nav' + (isActive(item, pathname) ? ' on' : '')}>
          {item.icon}
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default function Layout() {
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: '100vh', background: '#fff', position: 'relative' }}>
      <aside
        style={{
          flex: '1 1 260px', maxWidth: 300, borderRight: '1px solid #ECEEF1', padding: '24px 16px 20px',
          boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 6,
          position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0 8px 18px' }}>
          <div
            style={{
              width: 46, height: 46, borderRadius: 12, background: 'var(--accent)', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <span style={{ fontWeight: 700, fontSize: 18 }}>[KOMPANIYA]</span>
            <span className="muted" style={{ fontSize: 14 }}>ERP tizimi</span>
          </div>
        </div>
        <NavList items={MAIN_NAV} />
        <span style={{ fontSize: 13, fontWeight: 600, color: '#6B7280', padding: '18px 14px 6px' }}>Yo'nalishlar</span>
        <NavList items={DIR_NAV} />
        <div style={{ marginTop: 'auto', borderTop: '1px solid #ECEEF1', padding: '18px 8px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="av" style={{ width: 44, height: 44, fontSize: 15 }}>BT</div>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
            <span style={{ fontSize: 16, fontWeight: 600 }}>Bobur Tursunov</span>
            <span className="muted" style={{ fontSize: 14 }}>Rahbar</span>
          </div>
          <button
            type="button"
            aria-label="Chiqish"
            onClick={() => setLogoutOpen(true)}
            style={{ color: '#6B7280', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 0, background: 'transparent', cursor: 'pointer' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" />
            </svg>
          </button>
        </div>
      </aside>
      <Outlet />
      {logoutOpen && <LogoutModal onClose={() => setLogoutOpen(false)} />}
    </div>
  )
}
