import { useLayoutEffect, useRef } from 'react'
import { CloseButton } from '@/components/ui/button/CloseButton'
import {
  DialogController,
  FULLSCREEN_DIALOG_CLASSES,
  useDialogCloseEvents,
} from '@/components/ui/dialog/nativeDialog'
import { HEADER_TEXT } from '@/constants/layout/header'
import { useAuth } from '@/hooks/auth/useAuth'
import { cn } from '@/utils/app/cn'
import { HeaderBar } from './HeaderBar'
import { PANEL_ROW } from './headerClasses'
import { MainNav } from './MainNav'
import { SAFE_AREA_X } from '@/components/layout/safeArea'
import { AccountNavItems, GuestNavItems } from './UserMenu'
import type { ReactNode } from 'react'

const DIALOG_CLASSES = [
  FULLSCREEN_DIALOG_CLASSES,
  'p-0',
  SAFE_AREA_X,
  'overflow-y-auto overscroll-contain backdrop:bg-overlay',
]

const PANEL_CLASSES =
  'max-h-menu-panel overflow-y-auto overscroll-contain bg-white px-4 py-4 shadow-header md:px-6'

interface MenuPanelProps {
  dialogId: string
  isOpen: boolean
  onClose: () => void
  searchControl: ReactNode
}

export function MenuPanel({
  dialogId,
  isOpen,
  onClose,
  searchControl,
}: MenuPanelProps): JSX.Element {
  const { isAuthenticated } = useAuth()
  const { isOpenRef, dialogEvents } = useDialogCloseEvents(onClose)
  const homeLinkRef = useRef<HTMLAnchorElement>(null)

  useLayoutEffect(() => {
    if (isOpen) homeLinkRef.current?.focus()
  }, [isOpen])

  return (
    <dialog
      id={dialogId}
      aria-label={HEADER_TEXT.menuDialog}
      className={cn(DIALOG_CLASSES)}
      {...dialogEvents}
    >
      <DialogController dialogId={dialogId} isOpen={isOpen} isOpenRef={isOpenRef} />
      {isOpen && (
        <>
          <div className="bg-white pt-safe-top">
            <HeaderBar
              searchControl={searchControl}
              menuControl={<CloseButton label={HEADER_TEXT.closeMenu} onClick={onClose} />}
            />
          </div>
          <div className={PANEL_CLASSES}>
            <MainNav orientation="column" firstLinkRef={homeLinkRef} />
            <hr className="my-2 border-light-medium" />
            {isAuthenticated ? (
              <AccountNavItems itemClassName={PANEL_ROW} />
            ) : (
              <GuestNavItems itemClassName={PANEL_ROW} />
            )}
          </div>
        </>
      )}
    </dialog>
  )
}
