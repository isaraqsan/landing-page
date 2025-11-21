
import { ref, computed } from 'vue'
import { useColorMode } from '#imports'

export const primaryColor = computed(() => {
    const colorMode = useColorMode()
    return colorMode.value === 'dark' ? 'bg-primary-500' : '#5B21B6'
})
