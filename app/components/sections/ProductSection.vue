<script setup lang="ts">
import { useColorClasses } from '~/composable/useColorClasses'
import type { LandingPageSection, ProductItem } from '~/models/models'


const { bgColor, cardBg, titleColor, descColor } = useColorClasses()

const config = useRuntimeConfig()

const props = defineProps<{
  section: LandingPageSection<ProductItem>
  sectionId: string
}>()

const goToOrder = () => {
  navigateTo('/order', { replace: true })
}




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

      <!-- Product Grid -->
      <div v-if="section.content?.length" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        <div v-for="item in section.content" :key="item.id" @click="goToOrder"
          class="rounded-2xl shadow-md hover:shadow-xl p-6 transition-all hover:-translate-y-2 flex flex-col"
          :class="cardBg">

          <!-- Product Image -->
          <div class="w-full h-48 rounded-xl overflow-hidden mb-4">
            <img :src="`${config.public.API_UPLOAD}${item.image}`" :alt="item.name"
              class="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
          </div>

          <!-- Name -->
          <h3 :class="['text-lg font-semibold mb-2', titleColor]">
            {{ item.name }}
          </h3>

          <!-- Description (truncate) -->
          <p :class="['text-sm line-clamp-2 mb-3', descColor]">
            {{ item.description }}
          </p>

          <!-- Price -->
          <p class="text-primary-600 dark:text-dark-100 font-bold text-lg mt-auto">
            {{ item.price ? 'Rp ' + item.price.toLocaleString() : '-' }}
          </p>

        </div>

      </div>
    </div>
  </section>
</template>
