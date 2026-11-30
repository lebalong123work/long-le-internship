import { Skeleton } from '@/components/ui/feedback/Skeleton'
import { PRODUCT_DETAIL_LAYOUT } from './productDetailLayout'

export function ProductDetailSkeleton(): JSX.Element {
  return (
    <div aria-hidden="true">
      <div className="py-4xs">
        <Skeleton className="h-skeleton-line w-breadcrumb-skeleton max-w-full" />
      </div>
      <div className={PRODUCT_DETAIL_LAYOUT.columns}>
        <div className={PRODUCT_DETAIL_LAYOUT.gallery}>
          <Skeleton className="aspect-gallery w-full" />
          <div className="mt-6 grid grid-cols-3 gap-6">
            <Skeleton className="aspect-square" />
            <Skeleton className="aspect-square" />
            <Skeleton className="aspect-square" />
          </div>
        </div>
        <div className={PRODUCT_DETAIL_LAYOUT.info}>
          <Skeleton className="h-pdp-title w-2/3" />
          <Skeleton className="mt-6 h-pdp-desc w-full" />
          <Skeleton className="mt-4 h-rating-stars w-rating-pdp" />
          <Skeleton className="mt-6 h-pdp-colors w-pdp-colors" />
          <Skeleton className="mt-6 h-pdp-sizes w-pdp-sizes" />
          <Skeleton className="mt-6 h-pdp-quantity w-stepper" />
        </div>
      </div>
    </div>
  )
}
