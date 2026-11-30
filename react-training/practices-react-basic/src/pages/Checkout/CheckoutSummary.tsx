import { useId } from 'react'
import { Link } from 'react-router-dom'
import { OrderAmounts } from '@/components/order/OrderAmounts'
import { OrderLineItem } from '@/components/order/OrderLineItem'
import { ORDER_SUMMARY_CLASSES } from '@/components/order/orderSummaryClasses'
import { Button } from '@/components/ui/button/Button'
import { TEXT_LINK } from '@/components/ui/styles/interactionClasses'
import { CART_TEXT } from '@/constants/cart/cart'
import { CHECKOUT_TEXT } from '@/constants/order/checkout'
import { ROUTES } from '@/constants/app/routes'
import { formatCurrency } from '@/utils/app/formatCurrency'
import { productImageSrc } from '@/utils/product/productImage'
import { stockIssue } from './stockIssue'
import type { CartLine, CartSummary } from '@/hooks/cart/useCartLines'

interface CheckoutSummaryProps {
  lines: CartLine[]
  summary: CartSummary
  isPlaceOrderBlocked: boolean
  isPlacing?: boolean
}

interface SummaryRowProps {
  line: CartLine
}

const SUMMARY_CLASSES = {
  issue: 'font-body text-sm font-bold leading-normal text-dark',
  blocked: 'flex flex-col gap-2 font-body text-sm leading-normal text-dark',
  cartLink: TEXT_LINK,
}

function SummaryRow({ line }: SummaryRowProps): JSX.Element | null {
  const { item, product } = line
  if (product === null) return null
  const issue = stockIssue(line)

  return (
    <OrderLineItem
      imageSrc={productImageSrc(product)}
      name={product.name}
      variantLabel={CART_TEXT.variant(item.color, item.size)}
      quantityLabel={CHECKOUT_TEXT.quantity(item.quantity)}
      lineTotalLabel={formatCurrency(product.price * item.quantity, 'long')}
    >
      {issue && <p className={SUMMARY_CLASSES.issue}>{issue}</p>}
    </OrderLineItem>
  )
}

export function CheckoutSummary({
  lines,
  summary,
  isPlaceOrderBlocked,
  isPlacing = false,
}: CheckoutSummaryProps): JSX.Element {
  const blockedMessageId = useId()

  return (
    <section aria-label={CART_TEXT.summaryLabel} className={ORDER_SUMMARY_CLASSES.section}>
      <ul className={ORDER_SUMMARY_CLASSES.list}>
        {lines.map((line) => (
          <SummaryRow key={line.item.id} line={line} />
        ))}
      </ul>
      <hr className={ORDER_SUMMARY_CLASSES.divider} />
      <OrderAmounts
        subtotal={summary.subtotal}
        shippingFee={summary.shippingFee}
        total={summary.total}
      />
      <Button
        type="submit"
        disabled={isPlaceOrderBlocked}
        isLoading={isPlacing}
        aria-describedby={isPlaceOrderBlocked ? blockedMessageId : undefined}
        className="w-full"
      >
        {CHECKOUT_TEXT.placeOrder}
      </Button>
      {isPlaceOrderBlocked && (
        <div className={SUMMARY_CLASSES.blocked}>
          <p id={blockedMessageId}>{CHECKOUT_TEXT.stockProblem}</p>
          <Link to={ROUTES.CART} className={SUMMARY_CLASSES.cartLink}>
            {CHECKOUT_TEXT.backToCart}
          </Link>
        </div>
      )}
    </section>
  )
}
