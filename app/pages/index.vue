<script setup lang="ts">
import { computed, watch } from 'vue'
import { useLandingPage } from '~/composable/useLandingPage'

// import components
import HomeSection from '~/components/sections/HomeSection.vue'
import ServiceSection from '~/components/sections/ServiceSection.vue'
import GallerySection from '~/components/sections/GallerySection.vue'
import TeamsSection from '~/components/sections/TeamsSection.vue'
import ProductSection from '~/components/sections/ProductSection.vue'

// fetch API
const { sectionsList, pending, error } = useLandingPage(1)

// Map nama section dari API → komponen Vue
const sectionComponents: Record<string, any> = {
  home: HomeSection,
  features: ServiceSection,
  gallery: GallerySection,
  team: TeamsSection,
  products: ProductSection
}

// Debug
watch(sectionsList, val => {
  console.log('Landing Page Sections (API Ordered):', val)
})
</script>

<template>
  <div v-if="!pending && sectionsList.length">
    <component
      v-for="section in sectionsList"
      :is="sectionComponents[section.name]"
      :key="section.name"
      :sectionId="section.name"
      :section="section"
    />
  </div>

  <div v-else-if="pending">
    <p class="text-center text-muted">Loading...</p>
  </div>

  <div v-else>
    <p class="text-center text-muted">No sections available</p>
  </div>
</template>
