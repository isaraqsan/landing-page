<script setup lang="ts">
import type { LandingPageSection, GalleryItem } from '~/models/models'
const config = useRuntimeConfig()
const colorMode = useColorMode()

const props = defineProps<{
  section: LandingPageSection<GalleryItem>
  sectionId: string  // <-- tambahkan tipe string
}>()


const bgColor = computed(() => colorMode.value === 'dark' ? 'bg-dark-900' : 'bg-primary-100')
const titleColor = computed(() => colorMode.value === 'dark' ? 'text-dark-100' : 'text-primary-900')
const descColor = computed(() => colorMode.value === 'dark' ? 'text-dark-300' : 'text-primary-700')
const cardBg = computed(() =>
  colorMode.value === 'dark'
    ? 'bg-dark-600'
    : 'bg-primary-50'
)

// generate random heights untuk abstract effect
const randomHeights = computed(() =>
  props.section.content?.map(() => 200 + Math.floor(Math.random() * 150)) || []
)
const isVideo = (url: string) => /\.(mp4|webm|ogg)$/i.test(url)

</script>

<template>
  <section :id="sectionId" :class="['py-20 transition-colors duration-300', bgColor]">
    <div class="container mx-auto px-4">
      <!-- Title -->
      <h2 v-if="section.title" :class="['text-4xl lg:text-5xl font-extrabold text-center mb-4', titleColor]">
        {{ section.title }}
      </h2>

      <!-- Description -->
      <p v-if="section.description" :class="['text-center max-w-3xl mx-auto mb-12', descColor]">
        {{ section.description }}
      </p>

      <!-- Abstract Gallery Grid -->
      <div v-if="section.content && section.content.length"
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-fr">
        <div v-for="(item, index) in section.content" :key="item.id"
          class="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-1"
          :style="{ height: randomHeights[index] + 'px' }">
          <img :src="`${config.public.API_UPLOAD}${item.image}`" :alt="item.title"
            class="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
          <div class="p-4 bg-white dark:bg-gray-800">
            <h3 class="font-semibold text-lg mb-1" :class="titleColor">{{ item.title }}</h3>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
