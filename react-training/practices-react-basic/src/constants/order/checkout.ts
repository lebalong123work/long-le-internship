import type { PaymentMethod } from '@/types/order'

export interface PaymentOption {
  value: PaymentMethod
  label: string
}

export const PAYMENT_METHOD_LABELS: Readonly<Record<PaymentMethod, string>> = {
  cod: 'Cash on delivery (COD)',
  'bank-transfer': 'Bank transfer',
  'credit-card': 'Credit card',
}

const PAYMENT_METHOD_ORDER: readonly PaymentMethod[] = ['cod', 'bank-transfer', 'credit-card']

export const PAYMENT_OPTIONS: readonly PaymentOption[] = PAYMENT_METHOD_ORDER.map((value) => ({
  value,
  label: PAYMENT_METHOD_LABELS[value],
}))

export const LOCKED_PAYMENT_METHODS: readonly PaymentMethod[] = ['bank-transfer', 'credit-card']

export const CHECKOUT_TEXT = {
  title: 'Checkout',
  breadcrumbHome: 'Home',
  breadcrumbCart: 'Cart',
  breadcrumbCheckout: 'Checkout',
  loading: 'Loading checkout',
  placing: 'Placing your order',
  shippingLegend: 'Shipping address',
  paymentLegend: 'Payment method',
  fullName: 'Full name',
  phone: 'Phone number',
  email: 'Email',
  address: 'Address',
  province: 'Province / City',
  provincePlaceholder: 'Select a province / city',
  ward: 'Ward / Commune',
  wardPlaceholder: 'Select a ward / commune',
  note: 'Note (optional)',
  paymentLocked:
    'This payment method is locked right now. Sorry for the trouble. Please choose another payment method, or contact us on the Contact page for help.',
  subtotal: 'Subtotal',
  shipping: 'Shipping',
  freeShipping: 'Free',
  total: 'Total',
  stockProblem: 'Some products are out of stock. Update your cart to continue.',
  backToCart: 'Back to cart',
  placeOrder: 'Place Order',
  quantity: (quantity: number): string => `Qty ${quantity}`,
  onlyLeft: (stock: number): string => `Only ${stock} left`,
} as const
