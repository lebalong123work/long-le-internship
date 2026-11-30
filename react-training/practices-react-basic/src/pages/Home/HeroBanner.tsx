import { useId } from 'react'
import { ButtonLink } from '@/components/ui/button/ButtonLink'
import { FOCUS_RING_ON_BRAND } from '@/components/ui/styles/interactionClasses'
import { HERO_SLIDES, HERO_TEXT } from '@/constants/product/hero'
import { ROUTES } from '@/constants/app/routes'
import { cn } from '@/utils/app/cn'
import { HeroCarousel } from './HeroCarousel'

const BANNER_CLASSES = {
  section: 'rounded-5 bg-brand',
  layout:
    'container flex flex-col gap-10 px-4 py-10 md:px-6 xl:h-hero xl:flex-row xl:items-start xl:justify-between xl:gap-0 xl:px-0 xl:py-0',
  text: 'flex flex-col items-start xl:w-hero-text xl:pt-9xl',
  title:
    'text-balance font-heading text-h2 font-bold text-white md:text-display xl:max-w-hero-title xl:text-wrap',
  description: 'mt-6 font-body text-body-lg text-light-medium',
  shopNow: 'mt-10 w-button',
  photo: 'w-full xl:mr-6xl xl:mt-20 xl:w-hero-photo xl:shrink-0',
}

export function HeroBanner(): JSX.Element {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className={BANNER_CLASSES.section}>
      <div className={BANNER_CLASSES.layout}>
        <div className={BANNER_CLASSES.text}>
          <h1 id={titleId} className={BANNER_CLASSES.title}>
            {HERO_TEXT.title}
          </h1>
          <p className={BANNER_CLASSES.description}>{HERO_TEXT.description}</p>
          <ButtonLink
            to={ROUTES.SHOP}
            variant="light"
            className={cn(BANNER_CLASSES.shopNow, FOCUS_RING_ON_BRAND)}
          >
            {HERO_TEXT.shopNow}
          </ButtonLink>
        </div>
        <div className={BANNER_CLASSES.photo}>
          <HeroCarousel slides={HERO_SLIDES} />
        </div>
      </div>
    </section>
  )
}
