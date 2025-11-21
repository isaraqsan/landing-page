<script setup lang="ts">
import { useProducts } from '~/composable/useProducts'
import { useCompany } from '~/composable/useCompany'
import type { ProductItem } from '~/models/models'
import { useColorClasses } from '~/composable/useColorClasses'

const { bgColor, cardBg, titleColor, descColor, buttonColor, buttonTextColor } = useColorClasses()

// Product API
const { products, productsPending, productsError } = useProducts()

// Company API (ambil nomor telepon)
const { company } = useCompany()
const companyPhone = computed(() => company.value?.phone || '6285117157268')

// Cart state
const cart = reactive<Record<number, number>>({})

// Total items
const totalItems = computed(() =>
    Object.values(cart).reduce((a, b) => a + b, 0)
)

// Checkout WA
const checkoutToWA = () => {
    const selectedProducts = products.value
        .filter(p => cart[p.id])
        .map((p, idx) => {
            const qty = cart[p.id] || 0
            const subtotal = (p.price ?? 0) * qty
            return `${idx + 1}. ${p.name}
   Qty: ${qty} x Rp ${(p.price ?? 0).toLocaleString()}
   Subtotal: Rp ${subtotal.toLocaleString()}`
        })
        .join('\n\n')

    const totalPrice = products.value
        .filter(p => cart[p.id])
        .reduce((sum, p) => sum + ((p.price ?? 0) * (cart[p.id] || 0)), 0)

    const message = `
Halo, saya ingin melakukan pemesanan produk berikut:

${selectedProducts}

Total Item: ${totalItems.value}
Total Harga: Rp ${totalPrice.toLocaleString()}

Terima kasih!
    `.trim()

    // Format nomor WA internasional
    const phone = companyPhone.value.replace(/^0/, '62')
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
}


const API_UPLOAD = useRuntimeConfig().public.API_UPLOAD
</script>

<template>
    <div :class="[bgColor, 'min-h-screen py-12 transition-colors duration-300']">
        <div class="container mx-auto px-4">

            <!-- Title -->
            <h1 :class="['text-4xl font-extrabold mb-8 text-center', titleColor]">
                Shop
            </h1>

            <!-- Loading -->
            <div v-if="productsPending" class="text-center py-10 text-gray-500">
                Loading products...
            </div>

            <!-- Error -->
            <div v-if="productsError" class="text-center py-10 text-red-500">
                Failed to load products.
            </div>

            <!-- Product Grid -->
            <div v-if="products.length" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                <div v-for="p in products" :key="p.id"
                    :class="[cardBg, 'rounded-3xl shadow-md hover:shadow-xl p-5 transition-all duration-300 hover:-translate-y-2 flex flex-col']">
                    <!-- Image -->
                    <div class="w-full h-48 rounded-xl overflow-hidden mb-4">
                        <img :src="`${API_UPLOAD}${p.image}`"
                            class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                            :alt="p.name" />
                    </div>

                    <!-- Name -->
                    <h3 :class="['text-lg font-semibold mb-1', titleColor]">
                        {{ p.name }}
                    </h3>

                    <!-- Description -->
                    <p :class="['text-sm line-clamp-2 mb-3', descColor]">
                        {{ p.description }}
                    </p>

                    <!-- Price -->
                    <p :class="descColor" class="font-bold text-lg mb-4">
                        Rp {{ (p.price ?? 0).toLocaleString() }}
                    </p>

                    <!-- Qty Selector -->
                    <div class="mt-auto">
                        <button v-if="!cart[p.id]" @click="cart[p.id] = 1" :class="[
                            'w-full py-2.5 rounded-xl font-semibold text-center transition-all shadow-md hover:shadow-lg',
                            buttonTextColor, buttonColor
                        ]">
                            Add To Cart
                        </button>

                        <div v-else
                            class="flex items-center justify-between bg-gray-100 dark:bg-dark-700 px-4 py-2 rounded-xl">
                            <button @click="cart[p.id] = Math.max((cart[p.id] || 0) - 1, 0)" class="w-9 h-9 flex items-center justify-center
             rounded-full bg-gray-300 hover:bg-gray-400 
             dark:bg-dark-600 dark:hover:bg-dark-500
             transition-all text-xl font-bold">
                                -
                            </button>

                            <span class="text-lg font-semibold w-8 text-center">
                                {{ cart[p.id] }}
                            </span>

                            <button @click="cart[p.id] = (cart[p.id] || 0) + 1"
                                :class="['w-9 h-9 flex items-center justify-center rounded-full text-white hover:bg-primary-700 transition-all text-xl font-bold', buttonColor]">
                                +
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Floating Checkout Bar -->
            <div v-if="totalItems > 0"
                :class="[buttonColor, 'fixed bottom-5 left-1/2 -translate-x-1/2 w-[90%] max-w-md text-white flex items-center justify-between px-6 py-4 rounded-2xl shadow-2xl transition-all z-[9999]']">

                <div class="flex items-center gap-3">
                    <i class="i-heroicons-shopping-cart-20-solid text-2xl"></i>
                    <span class="font-semibold text-lg">
                        {{ totalItems }} item{{ totalItems > 1 ? 's' : '' }}
                    </span>
                </div>

                <button @click="checkoutToWA"
                    class="bg-white text-primary-600 px-5 py-2 rounded-xl font-semibold shadow-md hover:shadow-lg transition">
                    Checkout
                </button>
            </div>

        </div>
    </div>
</template>
