import { Link } from 'react-router-dom'
import { buttonVariants, GRADIENT_TEXT } from '@/components/ui/button/buttonVariants'
import { FOCUS_RING, LINK_HOVER_OPACITY } from '@/components/ui/styles/interactionClasses'
import { cn } from '@/utils/app/cn'
import type { ReactNode } from 'react'

interface ButtonLinkProps {
  to: string
  state?: unknown
  reloadDocument?: boolean
  children: ReactNode
  variant?: 'primary' | 'light'
  className?: string
}

export function ButtonLink({
  to,
  state,
  reloadDocument,
  children,
  variant = 'primary',
  className,
}: ButtonLinkProps): JSX.Element {
  return (
    <Link
      to={to}
      state={state}
      reloadDocument={reloadDocument}
      className={cn(buttonVariants({ variant }), FOCUS_RING, LINK_HOVER_OPACITY, className)}
    >
      {variant === 'light' ? <span className={GRADIENT_TEXT}>{children}</span> : children}
    </Link>
  )
}
