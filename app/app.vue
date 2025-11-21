<script setup lang="ts">
import { provide } from 'vue'
import type { LandingPageSection } from '~/models/models'
import { useLandingPage } from '~/composable/useLandingPage'
import { useGlobalLoading } from './composable/useGlobalLoading'
import { useCompany } from './composable/useCompany'

const config = useRuntimeConfig()

// Dark/light theme color
const colorMode = useColorMode()
const themeColor = computed(() => colorMode.value === 'dark' ? '#171717' : '#ffffff')

// API data (landing sections)
const { sectionsList } = useLandingPage(1)
provide<Ref<LandingPageSection[]>>('sectionsList', sectionsList)

// Global loading overlay
const { isLoading } = useGlobalLoading()

// Company data resolver (SSR friendly with fallback env)
const { company } = useCompany()
const companyName = computed(() =>
  company.value?.name ||
  config.public.COMPANY_NAME ||
  'My Company'
)

const companyDesc = computed(() =>
  company.value?.name ||
  config.public.COMPANY_DESC ||
  `Website resmi ${companyName.value}`
)

// SEO Meta (SSR friendly)
useHead({
  title: companyName,
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: themeColor.value },
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

useSeoMeta({
  title: companyName,
  description: companyDesc,

  // OpenGraph
  ogTitle: companyName,
  ogDescription: companyDesc,
  ogImage: `${config.public.API_UPLOAD}/og-default.png`,
  ogType: 'website',

  // Twitter
  twitterTitle: companyName,
  twitterDescription: companyDesc,
  twitterImage: `${config.public.API_UPLOAD}/og-default.png`,
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp :toaster="{ expand: false }">
    <AppHeader />

    <UMain>
      <NuxtPage />
    </UMain>

    <AppFooter />

    <!-- GLOBAL MODERN LOADING OVERLAY -->
    <div v-if="isLoading"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center flex-col gap-4">
      <div class="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      <div class="text-white text-lg font-medium">Loading...</div>
    </div>
  </UApp>
</template>
