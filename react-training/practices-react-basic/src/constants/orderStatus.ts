// Order statuses from docs/requirements/features/order.md
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [ORDER_STATUS.PENDING]: 'Pending',
  [ORDER_STATUS.PROCESSING]: 'Processing',
  [ORDER_STATUS.SHIPPED]: 'Shipped',
  [ORDER_STATUS.DELIVERED]: 'Delivered',
  [ORDER_STATUS.CANCELLED]: 'Cancelled',
}

export const ORDER_STATUS_BADGE_CLASSES: Record<OrderStatus, string> = {
  [ORDER_STATUS.PENDING]: 'bg-status-pending-bg text-status-pending-text',
  [ORDER_STATUS.PROCESSING]: 'bg-status-processing-bg text-status-processing-text',
  [ORDER_STATUS.SHIPPED]: 'bg-status-shipped-bg text-status-shipped-text',
  [ORDER_STATUS.DELIVERED]: 'bg-status-delivered-bg text-status-delivered-text',
  [ORDER_STATUS.CANCELLED]: 'bg-status-cancelled-bg text-status-cancelled-text',
}

export const ORDER_STATUS_NEUTRAL_BADGE_CLASS = 'bg-light-medium text-dark'

export interface OrderTimelineStep {
  status: OrderStatus
  label: string
}

export const ORDER_TIMELINE_STEPS: readonly OrderTimelineStep[] = [
  { status: ORDER_STATUS.PENDING, label: 'Ordered' },
  { status: ORDER_STATUS.PROCESSING, label: ORDER_STATUS_LABELS[ORDER_STATUS.PROCESSING] },
  { status: ORDER_STATUS.SHIPPED, label: ORDER_STATUS_LABELS[ORDER_STATUS.SHIPPED] },
  { status: ORDER_STATUS.DELIVERED, label: ORDER_STATUS_LABELS[ORDER_STATUS.DELIVERED] },
]

export function isOrderStatus(value: string): value is OrderStatus {
  return Object.prototype.hasOwnProperty.call(ORDER_STATUS_LABELS, value)
}
