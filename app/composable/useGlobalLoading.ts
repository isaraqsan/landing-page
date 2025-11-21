import { useState } from '#imports'

export const useGlobalLoading = () => {
  const isLoading = useState<boolean>('globalLoading', () => false)
  return { isLoading }
}
