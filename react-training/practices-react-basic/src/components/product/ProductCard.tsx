import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ARIA_DISABLED,
  FOCUS_RING,
  FOCUS_RING_ON_DARK,
  HOVER_OPACITY,
} from '@/components/ui/styles/interactionClasses'
import { CARD_INFO_PADDING, PRICE_TEXT_CLASSES } from '@/components/product/productCardClasses'
import { RatingStars } from '@/components/product/RatingStars'
import { WishlistHeartIcon } from '@/components/product/WishlistHeartIcon'
import { PRODUCT_CARD_TEXT } from '@/constants/product/productCard'
import { ROUTES } from '@/constants/app/routes'
import { useWishlist } from '@/hooks/wishlist/useWishlist'
import { cn } from '@/utils/app/cn'
import { formatCurrency } from '@/utils/app/formatCurrency'
import { formatReviewCount } from '@/utils/product/formatReviewCount'
import { splitHyphenatedWords } from '@/utils/product/splitHyphenatedWords'
import type { ReactNode } from 'react'
import type { Product } from '@/types'

const BOOKMARK_ICON = '/icons/card-bookmark.svg'
const CARD_ACTIONS = 'relative z-raised mt-auto flex flex-col gap-2 px-4 pb-6'
const NAME_PRICE_ROW = 'flex flex-col items-start md:flex-row md:justify-between md:gap-2'
const RATING_ROW =
  'mt-2xs flex flex-col items-start gap-y-1 md:flex-row md:flex-wrap md:items-center md:gap-x-2.5'

interface ProductCardProps {
  product: Product
  actions?: ReactNode
  className?: string
}

interface HeartButtonProps {
  product: Product
}

interface ProductNameProps {
  name: string
}

interface RatingProps {
  rating: number
  reviewCount: number
}

function HeartButton({ product }: HeartButtonProps): JSX.Element {
  const { isInWishlist, toggle, isLoaded } = useWishlist()
  const isSaved = isInWishlist(product.id)

  function handleClick(): void {
    if (!isLoaded) return
    toggle(product.id)
  }

  return (
    <button
      type="button"
      aria-label={PRODUCT_CARD_TEXT.saveToWishlist(product.name)}
      aria-pressed={isSaved}
      aria-disabled={isLoaded ? undefined : true}
      onClick={handleClick}
      className={cn(
        'pointer-events-auto size-8',
        FOCUS_RING,
        FOCUS_RING_ON_DARK,
        HOVER_OPACITY,
        ARIA_DISABLED
      )}
    >
      <WishlistHeartIcon isSaved={isSaved} withFrame />
    </button>
  )
}

function ProductName({ name }: ProductNameProps): JSX.Element {
  return (
    <>
      {splitHyphenatedWords(name).map((segment, index) =>
        segment.keepTogether ? (
          <span key={index} className="whitespace-nowrap">
            {segment.text}
          </span>
        ) : (
          segment.text
        )
      )}
    </>
  )
}

function Rating({ rating, reviewCount }: RatingProps): JSX.Element {
  return (
    <div className={RATING_ROW}>
      <RatingStars rating={rating} className="gap-1" />
      <p className="font-numeric text-sm leading-normal text-medium-dark">
        <span aria-hidden="true">
          {PRODUCT_CARD_TEXT.reviewCountShort(formatReviewCount(reviewCount))}
        </span>
        <span className="sr-only">{PRODUCT_CARD_TEXT.reviews(reviewCount)}</span>
      </p>
    </div>
  )
}

export function ProductCard({ product, actions, className }: ProductCardProps): JSX.Element {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const imageFailed = failedSrc === product.thumbnail

  return (
    <article
      className={cn(
        'group relative flex w-full max-w-card flex-col bg-white shadow-card can-hover:hover:shadow-card-hover',
        className
      )}
    >
      <div className="relative aspect-card w-full bg-placeholder-card">
        {!imageFailed && (
          <img
            src={product.thumbnail}
            alt=""
            loading="lazy"
            width={265}
            height={248}
            onError={() => setFailedSrc(product.thumbnail)}
            className="size-full object-cover"
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-raised flex h-14 items-center justify-end gap-4 bg-overlay pr-4 backdrop-blur-xs can-hover:opacity-0 can-hover:group-focus-within:opacity-100 can-hover:group-hover:opacity-100">
          <span aria-hidden="true" className="size-8">
            <img src={BOOKMARK_ICON} alt="" className="size-8" />
          </span>
          <HeartButton product={product} />
        </div>
      </div>
      <div className={CARD_INFO_PADDING}>
        <div className={NAME_PRICE_ROW}>
          <h3 className="min-w-0 break-words font-body text-sm font-bold leading-normal text-dark">
            <Link
              to={ROUTES.PRODUCT(product.id)}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary"
            >
              <ProductName name={product.name} />
            </Link>
          </h3>
          <p className={cn(PRICE_TEXT_CLASSES, 'mt-1 md:mt-0')}>
            {formatCurrency(product.price, 'short')}
          </p>
        </div>
        <p className="mt-1 font-body text-sm leading-normal text-medium-dark">
          {PRODUCT_CARD_TEXT.bestQuality}
        </p>
        <Rating rating={product.rating} reviewCount={product.reviewCount} />
      </div>
      {actions && <div className={CARD_ACTIONS}>{actions}</div>}
    </article>
  )
}
