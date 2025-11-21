import type { LandingPageResponse, LandingPageSection } from '~/models/models'
import { ref, computed } from 'vue'
import { useGlobalLoading } from './useGlobalLoading'

export const useLandingPage = (companyId: number) => {
  const config = useRuntimeConfig()
  const { isLoading } = useGlobalLoading() // state global overlay

  // ref yang menampung response
  const data = ref<LandingPageResponse | null>(null)
  const pending = ref(false)
  const error = ref<Error | null>(null)

  const fetchLandingPage = async () => {
    pending.value = true
    isLoading.value = true // start global overlay
    try {
      const res = await $fetch<LandingPageResponse>(
        `${config.public.API_URL}/landing-page?companyId=${companyId}`
      )

      // Optional: tambahkan delay untuk cek loading
      await new Promise(resolve => setTimeout(resolve, 1500))

      data.value = res
    } catch (err) {
      error.value = err as Error
    } finally {
      pending.value = false
      isLoading.value = false // stop global overlay
    }
  }

  fetchLandingPage()

  // computed: sections list dengan items (mapping image/photo)
  const sectionsList = computed(() => {
    if (!data.value?.data) return []

    return data.value.data.map((section: LandingPageSection<any>) => {
      const items = section.content?.map((item: any) => ({
        ...item,
        image: 'image' in item && item.image ? `${config.public.API_UPLOAD}${item.image}` : undefined,
        photo: 'photo' in item && item.photo ? `${config.public.API_UPLOAD}${item.photo}` : undefined
      })) ?? []

      return { ...section, items }
    })
  })

  return { data, sectionsList, pending, error, refresh: fetchLandingPage }
}
