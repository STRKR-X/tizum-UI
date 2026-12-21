import { cn } from '@/lib/utils'
import { initials } from '@/data/clients'

/** Initials avatar in the brand's soft teal. */
export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-accent-foreground', className)}
    >
      {initials(name)}
    </span>
  )
}
