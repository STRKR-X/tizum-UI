import { Badge, type badgeVariants } from '@/components/ui/badge'
import type { VariantProps } from 'class-variance-authority'

type Variant = NonNullable<VariantProps<typeof badgeVariants>['variant']>

/** Maps the design's badge classes (stored on orders) to shadcn Badge variants. */
const BY_CLASS: Record<string, Variant> = {
  'b-teal': 'brand',
  'b-green': 'success',
  'b-red': 'danger',
  'b-amber': 'warning',
  'b-gray': 'muted',
  'b-blue': 'info',
  'b-violet': 'violet',
}

export function StatusBadge({ tone, children }: { tone: string; children: React.ReactNode }) {
  return <Badge variant={BY_CLASS[tone] ?? 'muted'}>{children}</Badge>
}
