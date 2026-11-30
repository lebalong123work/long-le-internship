import { useNavigate } from 'react-router-dom'
import {
  keepPreviousData,
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/hooks/query/queryKeys'
import { ROUTES } from '@/constants/app/routes'
import { TOAST_MESSAGES } from '@/constants/app/toastMessages'
import * as cartService from '@/services/cart/cartService'
import * as orderService from '@/services/order/orderService'
import { requireCartOwner } from '@/utils/cart/cartOwner'
import { failureMessage } from '@/hooks/query/failureMessage'
import { retryUnlessNotFound } from '@/hooks/query/queryRetry'
import { useAuth } from '@/hooks/auth/useAuth'
import { CART_MUTATION_SCOPE } from '@/hooks/cart/useCart'
import { useCartOwner } from '@/hooks/cart/useCartOwner'
import { useToast } from '@/hooks/app/useToast'
import type { QueryClient, UseMutationResult, UseQueryResult } from '@tanstack/react-query'
import type { CartOwner, CreateOrderDto, GuestOrderLookup, Order, PaginatedList } from '@/types'

async function clearCartAfterOrder(owner: CartOwner): Promise<boolean> {
  try {
    await cartService.clearCart(owner)
    return true
  } catch {
    return false
  }
}

function invalidateOrderData(queryClient: QueryClient, owner: CartOwner): void {
  void queryClient.invalidateQueries({ queryKey: queryKeys.cart(owner) })
  void queryClient.invalidateQueries({ queryKey: queryKeys.orders.all(owner) })
}

export function useOrders(page: number): UseQueryResult<PaginatedList<Order>, Error> {
  const { user } = useAuth()
  const userId = user?.id
  const owner: CartOwner | null = userId ? { kind: 'user', id: userId } : null

  return useQuery({
    queryKey: queryKeys.orders.list(owner, page),
    queryFn: userId ? () => orderService.getOrdersByUser(userId, page) : skipToken,
    placeholderData: keepPreviousData,
  })
}

export function useOrder(orderId: string | undefined): UseQueryResult<Order, Error> {
  const owner = useCartOwner()

  return useQuery({
    queryKey: queryKeys.orders.detail(owner, orderId ?? ''),
    queryFn: owner && orderId ? () => orderService.getOrderById(owner, orderId) : skipToken,
    retry: retryUnlessNotFound,
  })
}

export function useCreateOrder(): UseMutationResult<Order, Error, CreateOrderDto> {
  const owner = useCartOwner()
  const queryClient = useQueryClient()
  const toast = useToast()
  const navigate = useNavigate()

  return useMutation({
    scope: CART_MUTATION_SCOPE,
    mutationFn: (payload) => orderService.createOrder(requireCartOwner(owner), payload),
    onSuccess: async (order) => {
      const orderOwner = requireCartOwner(owner)
      const cartCleared = await clearCartAfterOrder(orderOwner)
      if (!cartCleared) toast.error(TOAST_MESSAGES.cart.updateFailed)
      invalidateOrderData(queryClient, orderOwner)
      queryClient.setQueryData(queryKeys.orders.detail(orderOwner, order.id), order)
      navigate(ROUTES.ORDER_SUCCESS(order.id), { replace: true })
    },
    onError: (error) => {
      toast.error(failureMessage(error, TOAST_MESSAGES.order.failed))
      if (owner) invalidateOrderData(queryClient, owner)
    },
  })
}

export function useGuestOrderLookup(): UseMutationResult<Order, Error, GuestOrderLookup> {
  return useMutation({
    mutationFn: ({ email, orderId }) => orderService.findGuestOrder(email, orderId),
    retry: false,
  })
}
