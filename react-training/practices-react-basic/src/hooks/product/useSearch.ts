import { skipToken, useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/hooks/query/queryKeys'
import * as searchService from '@/services/product/searchService'
import { useDebounce } from '@/hooks/app/useDebounce'
import { normalizeQuery } from '@/utils/product/searchQuery'
import type { UseQueryResult } from '@tanstack/react-query'
import type { PaginatedList, Product, Suggestion } from '@/types'

type SearchResultsKey = ReturnType<typeof queryKeys.search.results>

export const SEARCH_DEBOUNCE_MS = 300

export const SUGGESTION_RETRY_COUNT = 1

function isSameSearch(previousKey: SearchResultsKey | undefined, search: string): boolean {
  return previousKey?.[2] === search
}

export function useSearchSuggestions(query: string): UseQueryResult<Suggestion[], Error> {
  const debouncedQuery = useDebounce(query, SEARCH_DEBOUNCE_MS)
  const search = normalizeQuery(debouncedQuery)

  return useQuery({
    queryKey: queryKeys.search.suggestions(search),
    queryFn: search ? () => searchService.searchSuggestions(search) : skipToken,
    retry: SUGGESTION_RETRY_COUNT,
  })
}

export function useSearchResults(
  query: string,
  page: number
): UseQueryResult<PaginatedList<Product>, Error> {
  const search = normalizeQuery(query)

  return useQuery({
    queryKey: queryKeys.search.results(search, page),
    queryFn: search ? () => searchService.searchProducts(search, page) : skipToken,
    placeholderData: (previousData, previousQuery) =>
      isSameSearch(previousQuery?.queryKey, search) ? previousData : undefined,
  })
}
