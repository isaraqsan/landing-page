<script setup lang="ts">
import { useColorClasses } from '~/composable/useColorClasses'
import { useCompany } from '~/composable/useCompany'

const { bgColorFooter, titleColor, descColor, buttonTextColor } = useColorClasses()
const { company } = useCompany()


const columns = computed(() => [
  {
    label: company?.value?.name || 'Company Name',
    children: [
      { label: company?.value?.address || 'Company Address' }
    ]
  }
])

const toast = useToast()
const email = ref('')
const loading = ref(false)

function onSubmit() {
  loading.value = true
  toast.add({
    title: 'Subscribed!',
    description: 'You\'ve been subscribed to our newsletter.'
  })
}
</script>

<template>
  <USeparator class="h-px" />

  <UFooter :class="[bgColorFooter, 'transition-colors duration-300']" :ui="{ top: 'border-b border-default' }">
    <template #top>
      <UContainer>
        <UFooterColumns :columns="columns">
          <template #default>
            <div v-for="(col, i) in columns" :key="i">
              <!-- Nama perusahaan besar -->
              <p :class="[descColor, 'text-2xl font-bold mb-1 tracking-wider uppercase', 'drop-shadow-sm']">
                {{ col.label }}
              </p>

              <!-- Alamat perusahaan -->
              <p :class="[descColor, 'text-sm']">{{ col.children[0]?.label }}</p>
            </div>
          </template>

          <template #right>
            <form @submit.prevent="onSubmit">
              <UFormField name="email" label="Subscribe to our newsletter" size="lg" :class="titleColor">
                <UInput v-model="email" type="email" class="w-full" placeholder="Enter your email">
                  <template #trailing>
                    <UButton type="submit" size="xs" label="Subscribe" />
                  </template>
                </UInput>
              </UFormField>
            </form>
          </template>
        </UFooterColumns>


      </UContainer>
    </template>

    <template #left>
      <p :class="['text-sm', descColor]">
        Alpha Cipta Teknologi • © {{ new Date().getFullYear() }}
      </p>
    </template>
  </UFooter>
</template>
