import type { ProductItem } from '~/models/models'

export const useProducts = (companyId?: string | number) => {
  const config = useRuntimeConfig()
  const id = companyId || config.public.COMPANYID

  const { data, error, pending } = useFetch<{ success: boolean; data: ProductItem[] }>(
    `${config.public.API_URL}/product`,
    {
      server: false,
      params: { companyId: id }
    }
  )

  // Ambil data dari API
  const products = computed(() => data.value?.data || [])

  return {
    products,
    productsError: error,
    productsPending: pending
  }
}
