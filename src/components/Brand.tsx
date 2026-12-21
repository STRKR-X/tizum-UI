import wordmarkDark from '../assets/brand/tizum-wordmark-dark.webp'
import wordmarkLight from '../assets/brand/tizum-wordmark-light.webp'

export const BRAND_NAME = 'TIZUM'

/**
 * TIZUM logo with the "ERP tizimi" caption.
 * tone="dark"  — black wordmark, for white backgrounds (sidebar)
 * tone="light" — white wordmark, for dark or colored backgrounds (login panel)
 */
export function Brand({ tone = 'dark', height = 22, caption = 'ERP tizimi' }: { tone?: 'dark' | 'light'; height?: number; caption?: string | null }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', alignSelf: 'flex-start', gap: 6, minWidth: 0 }}>
      <img
        src={tone === 'dark' ? wordmarkDark : wordmarkLight}
        alt={BRAND_NAME}
        height={height}
        style={{ height, width: 'auto', maxWidth: '100%', display: 'block' }}
      />
      {caption && (
        <span style={{ fontSize: 13, letterSpacing: '0.02em', color: tone === 'dark' ? '#6B7280' : 'rgba(255,255,255,.8)' }}>{caption}</span>
      )}
    </div>
  )
}
