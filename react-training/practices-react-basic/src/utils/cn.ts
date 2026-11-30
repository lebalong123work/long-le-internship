import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const SPACING_SCALE = [
  '6xs',
  '5xs',
  '4xs',
  '3xs',
  '2xs',
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
  '7xl',
  '8xl',
  '9xl',
  'safe-top',
  'safe-right',
  'safe-bottom',
  'safe-left',
  'screen-edge-top',
  'screen-edge-right',
  'screen-edge-bottom',
  'screen-edge-left',
  'toast-top',
]

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: SPACING_SCALE,
    },
    classGroups: {
      'font-size': [{ text: ['display', 'h1', 'h2', 'h3', 'h4', 'body-lg'] }],
      shadow: [{ shadow: ['header', 'card', 'card-hover', 'button', 'button-light', 'thumb'] }],
      rounded: [{ rounded: ['5', '10', 'hero'] }],
      'bg-image': [{ bg: ['brand'] }],
      w: [
        {
          w: [
            'card',
            'button',
            'main',
            'aside',
            'gallery',
            'info',
            'hero-text',
            'hero-photo',
            'hero-strip',
            'footer-brand',
            'search',
            'toast',
            'stepper',
            'breadcrumb-skeleton',
            'rating-card',
            'rating-pdp',
            'pdp-colors',
            'pdp-sizes',
            'gallery-thumb',
          ],
        },
      ],
      h: [
        {
          h: [
            'card',
            'header',
            'hero',
            'banner',
            'order-skeleton',
            'cart-row',
            'skeleton-line',
            'rating-stars',
            'pdp-title',
            'pdp-desc',
            'pdp-colors',
            'pdp-sizes',
            'pdp-quantity',
          ],
        },
      ],
      'max-w': [{ 'max-w': ['card', 'modal', 'hero-title', 'hero-photo', 'footer-brand'] }],
      'min-w': [{ 'min-w': ['button', 'logo'] }],
      'max-h': [{ 'max-h': ['menu-panel', 'modal'] }],
      'min-h': [{ 'min-h': ['footer', 'one-line'] }],
      size: [{ size: ['icon-sm', 'hero-thumb'] }],
      'grid-cols': [
        {
          'grid-cols': [
            'header',
            'footer',
            'cart-row-md',
            'cart-row-xl',
            'pdp',
            'products-2',
            'products-3',
            'products-4',
          ],
        },
      ],
      aspect: [{ aspect: ['card', 'hero-photo', 'gallery'] }],
      'border-w': [{ border: ['thin', 'strong'] }],
      'ring-w': [{ ring: ['thick'] }],
      'backdrop-blur': [{ 'backdrop-blur': ['xs', 'overlay'] }],
      'drop-shadow': [{ 'drop-shadow': ['hero'] }],
      opacity: [{ opacity: ['disabled', 'loading', 'hover'] }],
      z: [{ z: ['raised', 'header', 'toast'] }],
    },
  },
})

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
