import { ORDER_STATUS } from '@/constants/order/orderStatus'
import type { OrderStatus } from '@/constants/order/orderStatus'

export const ORDER_STATUS_BADGE_CLASSES: Record<OrderStatus, string> = {
  [ORDER_STATUS.PENDING]: 'bg-status-pending-bg text-status-pending-text',
  [ORDER_STATUS.PROCESSING]: 'bg-status-processing-bg text-status-processing-text',
  [ORDER_STATUS.SHIPPED]: 'bg-status-shipped-bg text-status-shipped-text',
  [ORDER_STATUS.DELIVERED]: 'bg-status-delivered-bg text-status-delivered-text',
  [ORDER_STATUS.CANCELLED]: 'bg-status-cancelled-bg text-status-cancelled-text',
}

export const ORDER_STATUS_NEUTRAL_BADGE_CLASS = 'bg-light-medium text-dark'
