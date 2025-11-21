<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useColorClasses } from '~/composable/useColorClasses'

const { bgColor, cardBg, titleColor, descColor, buttonColor, buttonTextColor } = useColorClasses()

// Form state
const form = reactive({
    name: '',
    email: '',
    message: ''
})

const submitting = ref(false)
const success = ref(false)
const error = ref('')

// Submit handler
const submitFeedback = async () => {
    if (!form.name || !form.email || !form.message) {
        error.value = 'Semua field wajib diisi!'
        return
    }

    submitting.value = true
    error.value = ''
    success.value = false

    try {
        // Ganti endpoint sesuai API kamu
        // await axios.post('/api/feedback', { ...form })

        success.value = true
        form.name = ''
        form.email = ''
        form.message = ''
    } catch (err: any) {
        error.value = err?.response?.data?.message || 'Gagal mengirim saran.'
    } finally {
        submitting.value = false
    }
}
const chooseEmail = async () => {
    if ('credentials' in navigator) {
        try {
            const cred = await (navigator as any).credentials.get({
                password: false,
                federated: { providers: ['https://accounts.google.com'] },
                mediation: 'optional'
            })
            if (cred && 'id' in cred) {
                form.email = cred.id // isi email yang dipilih
            }
        } catch (err) {
            console.log('No credential chooser available', err)
        }
    }
}

</script>

<template>
    <div :class="[bgColor, 'min-h-screen py-12 transition-colors duration-300']">
        <div class="container mx-auto px-4 max-w-lg">

            <!-- Title -->
            <h1 :class="['text-4xl font-extrabold mb-6 text-center', titleColor]">
                Saran & Kritik
            </h1>

            <!-- Description -->
            <p :class="['text-center mb-8', descColor]">
                Kami sangat menghargai masukanmu. Silakan isi form berikut untuk mengirim saran atau kritik.
            </p>

            <!-- Card Form -->
            <div :class="[cardBg, 'p-6 rounded-3xl shadow-md transition-all']">

                <!-- Name -->
                <div class="mb-4">
                    <label class="block mb-1 font-semibold" :class="descColor">Nama</label>
                    <input v-model="form.name" type="text" placeholder="Nama Anda"
                        class="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-dark-600 focus:outline-none focus:ring-2 focus:ring-primary transition-colors" />
                </div>

                <!-- Email -->
                <!-- Email -->
                <!-- Email -->
                <div class="mb-4">
                    <label class="block mb-1 font-semibold" :class="descColor">Email</label>

                    <!-- Manual input fallback -->
                    <input v-model="form.email" type="email" placeholder="Email Anda" autocomplete="email"
                        class="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-dark-600 focus:outline-none focus:ring-2 focus:ring-primary transition-colors mb-2" />

                    <!-- Google picker -->
                    <button type="button" @click="chooseEmail"
                        class="w-full py-3 rounded-xl font-semibold text-center transition-all shadow-md hover:shadow-lg bg-blue-500 text-white">
                        Pilih Email Google
                    </button>
                </div>



                <!-- Message -->
                <div class="mb-4">
                    <label class="block mb-1 font-semibold" :class="descColor">Pesan</label>
                    <textarea v-model="form.message" rows="5" placeholder="Tuliskan saran atau kritik Anda..."
                        class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-dark-600 focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"></textarea>
                </div>

                <!-- Error -->
                <div v-if="error" class="text-red-500 mb-3 text-sm">
                    {{ error }}
                </div>

                <!-- Success -->
                <div v-if="success" class="text-green-500 mb-3 text-sm">
                    Terima kasih, saran Anda telah dikirim!
                </div>

                <!-- Submit -->
                <button @click="submitFeedback" :disabled="submitting" :class="[
                    'w-full py-3 rounded-xl font-semibold text-center transition-all shadow-md hover:shadow-lg',
                    buttonTextColor, buttonColor
                ]">
                    {{ submitting ? 'Mengirim...' : 'Kirim Saran' }}
                </button>

            </div>

        </div>
    </div>
</template>
