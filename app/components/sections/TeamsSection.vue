<script setup lang="ts">
import type { LandingPageSection, TeamItem } from '~/models/models'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/autoplay'

import { Autoplay } from 'swiper/modules'
import { useColorClasses } from '~/composable/useColorClasses'

const config = useRuntimeConfig()
const { bgColor, cardBg, titleColor, descColor } = useColorClasses()

const props = defineProps<{
  section: LandingPageSection<TeamItem>
  sectionId: string
}>()
</script>

<template>
  <section :id="sectionId" :class="[bgColor, 'py-20 transition-colors duration-300']">
    <div class="container mx-auto px-4">

      <!-- Title -->
      <h2 v-if="section.title"
          :class="['text-4xl lg:text-5xl font-extrabold text-center mb-4', titleColor]">
        {{ section.title }}
      </h2>

      <!-- Description -->
      <p v-if="section.description"
         :class="['text-center max-w-3xl mx-auto mb-12', descColor]">
        {{ section.description }}
      </p>

      <!-- SLIDER MODE (>5 items) -->
      <Swiper
        v-if="section.content && section.content.length > 5"
        class="!py-12"
        :modules="[Autoplay]"
        :slides-per-view="1"
        :space-between="20"
        :autoplay="{ delay: 2500, disableOnInteraction: false }"
        :breakpoints="{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 }
        }"
        loop
      >
        <SwiperSlide v-for="member in section.content" :key="member.id">
          <div
            :class="[cardBg,
              'rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 p-6 flex flex-col items-center text-center'
            ]">

            <!-- Team Photo (Product-Style) -->
            <div class="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img
                :src="`${config.public.API_UPLOAD}${member.photo}`"
                :alt="member.name"
                class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <h3 :class="['font-semibold text-xl mb-1', titleColor]">{{ member.name }}</h3>
            <p :class="['text-sm', descColor]">{{ member.position }}</p>
          </div>
        </SwiperSlide>
      </Swiper>

      <!-- GRID MODE (≤5 items) -->
      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
      >
        <div
          v-for="member in section.content"
          :key="member.id"
          :class="[cardBg,
            'rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 p-6 flex flex-col items-center text-center'
          ]">

          <!-- Team Photo (Product-Style) -->
          <div class="w-full h-48 rounded-xl overflow-hidden mb-4">
            <img
              :src="`${config.public.API_UPLOAD}${member.photo}`"
              :alt="member.name"
              class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          <h3 :class="['font-semibold text-xl mb-1', titleColor]">{{ member.name }}</h3>
          <p :class="['text-sm', descColor]">{{ member.position }}</p>
        </div>
      </div>

    </div>
  </section>
</template>
