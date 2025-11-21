<script setup lang="ts">
import { computed } from 'vue'
import { useCompany } from '~/composable/useCompany'

const { company } = useCompany()
const config = useRuntimeConfig()

// full URL untuk logo
const logoUrl = computed(() => {
  if (!company.value?.logo) return ''
  // pastikan logo tidak double slash
  return company.value.logo.startsWith('http')
    ? company.value.logo
    : `${config.public.API_UPLOAD}${company.value.logo}`
})
// console.log("LOGO URL:", logoUrl) 
</script>
<template>
  <div class="app-logo">
    <img v-if="logoUrl" :src="logoUrl" alt="Company Logo" class="h-10 w-auto" />
    <slot v-else>
      <!-- fallback SVG default, bisa pakai versi kecil juga -->
      <svg width="40" height="40" viewBox="0 0 1020 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- SVG path di sini -->
      </svg>
    </slot>
  </div>
</template>