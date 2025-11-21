import type { Company } from '~/models/models'

export const useCompany = (companyId?: string) => {
  const config = useRuntimeConfig()
  const id = companyId || config.public.COMPANYID

  const { data, error, pending } = useFetch<{ success: boolean; data: Company }>(
    `${config.public.API_URL}/company`,
    {
      server: false,
      params: { companyId: id }
    }
  )

  // ambil data langsung
  const company = computed(() => data.value?.data)

  return {
    company,
    companyError: error,
    companyPending: pending
  }
}
