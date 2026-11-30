import { ProductCard } from '@/components/product/ProductCard'
import { CARD_INFO_PADDING } from '@/components/product/productCardClasses'
import { Skeleton } from '@/components/ui/feedback/Skeleton'
import { cn } from '@/utils/app/cn'
import type { ReactNode } from 'react'
import type { Product } from '@/types'

interface ProductGridProps {
  products: Product[]
  renderActions?: (product: Product) => ReactNode
  className?: string
}

interface ProductGridSkeletonProps {
  count: number
  className?: string
}

const GRID_CLASSES =
  'grid grid-cols-products-2 justify-center gap-4 md:grid-cols-products-3 md:gap-6 xl:grid-cols-products-4 xl:gap-10'

const SKELETON_BAR = 'h-skeleton-line'

function skeletonCount(count: number): number {
  return Number.isFinite(count) && count >= 1 ? Math.floor(count) : 0
}

function SkeletonCard(): JSX.Element {
  return (
    <div className="w-full max-w-card bg-white shadow-card">
      <Skeleton className="aspect-card w-full" />
      <div className={CARD_INFO_PADDING}>
        <Skeleton className={cn(SKELETON_BAR, 'w-2/3')} />
        <Skeleton className={cn(SKELETON_BAR, 'mt-1 w-1/3')} />
        <Skeleton className="mt-2xs h-rating-stars w-rating-card" />
      </div>
    </div>
  )
}

export function ProductGrid({
  products,
  renderActions,
  className,
}: ProductGridProps): JSX.Element | null {
  if (products.length === 0) return null

  return (
    <ul className={cn(GRID_CLASSES, className)}>
      {products.map((product) => (
        <li key={product.id} className="flex">
          <ProductCard product={product} actions={renderActions?.(product)} />
        </li>
      ))}
    </ul>
  )
}

export function ProductGridSkeleton({
  count,
  className,
}: ProductGridSkeletonProps): JSX.Element | null {
  const cards = skeletonCount(count)
  if (cards === 0) return null

  return (
    <div aria-hidden="true" className={cn(GRID_CLASSES, className)}>
      {Array.from({ length: cards }, (_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  )
}
