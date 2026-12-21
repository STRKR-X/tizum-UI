import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LogoutModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(17,24,39,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, zIndex: 50 }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lo-t"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 440, background: '#fff', borderRadius: 20, padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20, boxShadow: '0 20px 50px rgba(17,24,39,.25)' }}
      >
        <span style={{ width: 52, height: 52, borderRadius: 14, background: '#FDECEC', color: '#C62828', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" />
          </svg>
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h2 id="lo-t" style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>Tizimdan chiqasizmi?</h2>
          <span className="muted" style={{ fontSize: 16, lineHeight: 1.5 }}>
            Bobur Tursunov, qayta kirish uchun telefon raqam va parol kerak bo'ladi.
          </span>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
          <input type="checkbox" className="chk" />
          Barcha qurilmalardan chiqish
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
          <button type="button" className="btn2" onClick={onClose}>Bekor qilish</button>
          <button type="button" className="btn" style={{ background: '#C62828' }} onClick={() => navigate('/login')}>Chiqish</button>
        </div>
      </div>
    </div>
  )
}
