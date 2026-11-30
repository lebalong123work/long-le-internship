import { STATUS_PAGE_LAYOUT } from '@/components/page/pageLayout'
import { ButtonLink } from '@/components/ui/button/ButtonLink'
import { ROUTES } from '@/constants/app/routes'
import { UI_STATE_MESSAGES } from '@/constants/app/uiStateMessages'

export default function NotFound(): JSX.Element {
  return (
    <section className={STATUS_PAGE_LAYOUT.section}>
      <h1 className={STATUS_PAGE_LAYOUT.heading}>Page not found</h1>
      <p className={STATUS_PAGE_LAYOUT.message}>The page you are looking for does not exist.</p>
      <ButtonLink to={ROUTES.HOME} className={STATUS_PAGE_LAYOUT.action}>
        {UI_STATE_MESSAGES.backToHome}
      </ButtonLink>
    </section>
  )
}
