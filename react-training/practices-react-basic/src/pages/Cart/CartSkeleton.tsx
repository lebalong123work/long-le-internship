import { Skeleton } from '@/components/ui/feedback/Skeleton'
import { CART_LAYOUT } from './cartLayout'

const SKELETON_ROWS = [0, 1]

export function CartSkeleton(): JSX.Element {
  return (
    <div className={CART_LAYOUT.columns}>
      <div className={CART_LAYOUT.list}>
        {SKELETON_ROWS.map((row) => (
          <Skeleton key={row} className="h-cart-row" />
        ))}
      </div>
      <Skeleton className="h-cart-row xl:w-aside xl:shrink-0" />
    </div>
  )
}
