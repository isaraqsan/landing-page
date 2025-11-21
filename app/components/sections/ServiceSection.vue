<script setup lang="ts">
import { useColorClasses } from '~/composable/useColorClasses'
import type { LandingPageSection, FeatureItem } from '~/models/models'
const config = useRuntimeConfig()
const colorMode = useColorMode()
const appConfig = useAppConfig() // ambil app config
const { bgColor, cardBg, titleColor, descColor, iconGradient } = useColorClasses()

defineProps<{
    section: LandingPageSection<FeatureItem>
    sectionId: string   // <--- tambahkan prop id
}>()
</script>

<template>
  <section :id="sectionId" :class="[bgColor, 'py-20 transition-colors duration-300']">
    <div class="container mx-auto px-4">
      <!-- Title -->
      <h2 v-if="section.title" :class="['text-4xl lg:text-5xl font-extrabold text-center mb-4', titleColor]">
        {{ section.title }}
      </h2>

      <!-- Description -->
      <p v-if="section.description" :class="['text-center max-w-3xl mx-auto mb-12', descColor]">
        {{ section.description }}
      </p>

      <!-- Feature Items Grid -->
      <div v-if="section.content && section.content.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div v-for="item in section.content" :key="item.id"
          :class="['rounded-2xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2 p-6 flex flex-col items-center text-center', cardBg]">

          <!-- Icon / Image -->
          <div v-if="item.icon || item.image"
            :class="['w-20 h-20 rounded-full flex items-center justify-center mb-4', `bg-gradient-to-tr ${iconGradient}`]">
            <img :src="item.icon
              ? `${config.public.API_UPLOAD}${item.icon}`
              : item.image
                ? `${config.public.API_UPLOAD}${item.image}`
                : ''" alt="" class="w-12 h-12 object-contain" />
          </div>

          <!-- Title -->
          <h3 class="font-semibold text-xl mb-2" :class="titleColor">{{ item.title }}</h3>

          <!-- Description -->
          <p class="text-sm" :class="descColor">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
