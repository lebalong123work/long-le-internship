import { SIDEBAR_LAYOUT } from '@/components/page/pageLayout'
import { Skeleton } from '@/components/ui/feedback/Skeleton'
import { cn } from '@/utils/app/cn'

const SKELETON_FIELDS = [0, 1, 2, 3, 4]

export function CheckoutSkeleton(): JSX.Element {
  return (
    <div className={SIDEBAR_LAYOUT.columns}>
      <div className={cn(SIDEBAR_LAYOUT.main, 'gap-6')}>
        {SKELETON_FIELDS.map((field) => (
          <Skeleton key={field} className="h-20" />
        ))}
      </div>
      <Skeleton className={cn('h-cart-row', SIDEBAR_LAYOUT.aside)} />
    </div>
  )
}
