import { CATEGORIES } from '@/constants/product/categories'
import { ROUTES } from '@/constants/app/routes'
import type { CategorySlug } from '@/constants/product/categories'

export const CATEGORY_PARAM = 'category'

export function parseCategoryParam(value: string | null): CategorySlug | undefined {
  return CATEGORIES.find((category) => category.slug === value)?.slug
}

export function shopHref(category: CategorySlug | undefined): string {
  return category === undefined ? ROUTES.SHOP : ROUTES.SHOP_CATEGORY(category)
}
