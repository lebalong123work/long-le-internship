import { SCRIPT_FOCUS_RING } from '@/components/ui/styles/focusWithVisibleRing'
import { FOCUS_RING } from '@/components/ui/styles/interactionClasses'
import { cn } from '@/utils/app/cn'

export const SIDEBAR_LAYOUT = {
  columns: 'flex flex-col gap-10 xl:flex-row xl:items-start',
  main: 'flex min-w-0 flex-col xl:w-main xl:shrink-0',
  aside: 'xl:w-aside xl:shrink-0',
}

export const PAGE_CONTAINER = 'container px-4 py-10 md:px-6 xl:px-0'

export const PAGE_HEADING = cn(
  'font-heading text-h3 font-bold text-dark',
  FOCUS_RING,
  SCRIPT_FOCUS_RING
)

export const PAGE_SUBTEXT = 'mt-2 font-heading text-lg leading-normal text-medium-dark'

export const STATUS_PAGE_LAYOUT = {
  section: cn(PAGE_CONTAINER, 'flex flex-col items-center text-center'),
  heading: cn(PAGE_HEADING, 'break-words'),
  message: PAGE_SUBTEXT,
  action: 'mt-6',
}

export const ACCOUNT_HEADING = PAGE_HEADING

export const ACCOUNT_SECTION_HEADING = 'font-heading text-h4 font-bold text-dark'
