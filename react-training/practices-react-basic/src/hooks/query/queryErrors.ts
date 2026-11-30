import { isNotFoundError } from '@/services/apiClient'

export function isNotFound(error: unknown): boolean {
  return isNotFoundError(error)
}
