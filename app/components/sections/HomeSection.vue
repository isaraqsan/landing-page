<script setup lang="ts">
import type { BannerItem } from '~/models/models'
import { ref, computed, onMounted } from 'vue'

// swiper import hanya dipakai kalau fallback gambar
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

const props = defineProps<{
  section: { title: string; description?: string; banners: BannerItem[] }
  sectionId: string
}>()

const config = useRuntimeConfig()

// detect video
const isVideo = (url: string) => /\.(mp4|webm|ogg)$/i.test(url)

// cari banner video pertama
const videoBanner = computed(() =>
  props.section.banners.find(b => isVideo(b.image)) || null
)

// ref video untuk autoplay fix
const videoRef = ref<HTMLVideoElement | null>(null)
const sectionRef = ref<HTMLElement | null>(null)

onMounted(() => {
  // Observer untuk cek jika section Home kelihatan di layar
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (videoRef.value) {
          if (entry.isIntersecting) {
            videoRef.value.play().catch(() => { })
          } else {
            videoRef.value.pause()
          }
        }
      })
    },
    { threshold: 0.5 } // 50% area harus terlihat
  )

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
})


// pastikan video play
onMounted(() => {
  if (videoRef.value) {
    videoRef.value.play().catch(() => { })
  }
})
</script>

<template>
  <section :id="props.sectionId" ref="sectionRef" class="relative w-full h-screen overflow-hidden">
    <!-- Video Background -->
    <video v-if="videoBanner" ref="videoRef" :src="`${config.public.API_UPLOAD}${videoBanner.image}`" autoplay muted
      loop playsinline preload="none" class="w-full h-full object-cover"></video>

    <!-- Image Slider -->
    <Swiper v-else :modules="[Navigation, Pagination, Autoplay]" :slides-per-view="1" loop
      :autoplay="{ delay: 3500, disableOnInteraction: false }" pagination navigation class="w-full h-full">
      <SwiperSlide v-for="banner in props.section.banners" :key="banner.id" class="relative w-full h-full">
        <img :src="`${config.public.API_UPLOAD}${banner.image}`" :alt="banner.title" width="1920" height="1080"
          loading="lazy" class="w-full h-full object-cover" />

        <!-- dark overlay -->
        <div class="absolute inset-0 bg-black/40 pointer-events-none"></div>
      </SwiperSlide>
    </Swiper>

    <!-- Title -->
    <div class="absolute inset-0 flex items-center justify-center text-center px-4 pointer-events-none">
      <h2 class="text-white text-2xl sm:text-3xl lg:text-4xl font-light italic tracking-wide">
        {{ videoBanner ? videoBanner.title : props.section.title }}
      </h2>
    </div>
  </section>

</template>
