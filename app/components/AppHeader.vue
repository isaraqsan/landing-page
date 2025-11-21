<script setup lang="ts">
import { inject, ref, computed, onMounted, nextTick } from 'vue'
import type { LandingPageSection } from '~/models/models'

const { activeHeadings, updateHeadings } = useScrollspy()

// Inject sections dari layout
const sectionsList = inject<Ref<LandingPageSection[]>>('sectionsList')
const sl = sectionsList ?? ref<LandingPageSection[]>([])

const route = useRoute()

// cek apakah sedang di halaman utama
const isHome = computed(() => route.path === '/')

// Navigation handler -> scroll jika di home, navigate jika di halaman lain
const handleMenuClick = (id: string) => {
  const section = sl.value.find(s => s.name === id)

  if (!section) return
  if (id === 'home') {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    return
  }

  // jika section content kosong -> redirect ke page baru
  if (!section.content || (Array.isArray(section.content) && section.content.length === 0)) {
    navigateTo(`/${id}`)
    return
  }

  // jika di home, scroll ke section
  if (isHome.value) {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  } else {
    // jika bukan di home, tetap navigasi + scroll
    navigateTo('/#' + id)
  }
}


// Type guard
const isElement = (el: Element | null): el is Element => el !== null

// Menu items
const items = computed(() =>
  sl.value.map(s => ({
    label: s.title ?? s.name,
    id: s.name, // ganti dari "to" ke "id"
    active: activeHeadings.value.includes(s.name)
  }))
)

// Scrollspy registration
onMounted(async () => {
  await nextTick()

  const headings = sl.value
    .map(s => document.querySelector(`#${s.name}`))
    .filter(isElement)

  updateHeadings(headings)
})
</script>

<template>
  <UHeader class=" bg-primary-100/80 dark:bg-dark-900/80">
    <!-- LEFT -->
    <template #left>
      <NuxtLink to="/">
        <AppLogo class="w-auto h-6 shrink-0" />
      </NuxtLink>
    </template>

    <!-- RIGHT (Desktop Menu) -->
    <template #right>
      <UNavigationMenu :items="items" variant="link" class="hidden lg:block">
        <template #item="{ item }">
          <button @click="handleMenuClick(item.id)" class="px-3 py-2 rounded-md transition-colors duration-200" :class="item.active
            ? 'text-primary font-semibold border-b-2 border-primary'
            : 'text-primary-900 hover:text-gray-800 dark:text-dark-100 dark:hover:text-white'
            ">
            {{ item.label }}
          </button>
        </template>
      </UNavigationMenu>

      <UColorModeButton />
    </template>

    <!-- BODY (mobile) -->
    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5">
        <template #item="{ item }">
          <button @click="handleMenuClick(item.id)"
            class="block px-3 py-2 rounded-md transition-colors duration-200 w-full text-left" :class="item.active
              ? 'text-primary font-semibold bg-primary/10'
              : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
              ">
            {{ item.label }}
          </button>
        </template>
      </UNavigationMenu>

      <UButton class="mt-4" label="Download App" variant="subtle" block />
    </template>
  </UHeader>
</template>
