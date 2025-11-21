import { computed } from 'vue'
import { useColorMode } from '#imports'
import { useAppConfig } from '#app'

export const useColorClasses = () => {
  const colorMode = useColorMode()
  const appConfig = useAppConfig()

  const isDark = computed(() => colorMode.value === 'dark')

  return {
    bgColor: computed(() => isDark.value ? 'bg-dark-900' : 'bg-primary-100'),
    bgColorFooter: computed(() => isDark.value ? 'bg-dark-600' : 'bg-primary-50'),
    cardBg: computed(() => isDark.value ? 'bg-dark-600' : 'bg-primary-50'),
    titleColor: computed(() => isDark.value ? 'text-dark-100' : 'text-primary-900'),
    textColor: computed(() => isDark.value ? 'text-dark-100' : 'text-primary-900'),
    descColor: computed(() => isDark.value ? 'text-dark-300' : 'text-primary-700'),
    buttonColor: computed(() => isDark.value ? 'bg-dark-300' : 'bg-primary-700'),
    buttonTextColor: computed(() => isDark.value ? 'text-primary-700' : 'text-dark-300'),
    iconGradient: computed(() =>
      isDark.value
        ? `from-gray-700 to-${appConfig.ui.colors.primary}`
        : `from-${appConfig.ui.colors.primary} to-${appConfig.ui.colors.primary}-lighter`
    )
  }
}
