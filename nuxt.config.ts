export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content'
  ],

  runtimeConfig: {
    public: {
      API_URL: import.meta.env.NUXT_PUBLIC_API_URL,
      API_UPLOAD: import.meta.env.NUXT_PUBLIC_API_UPLOAD,
      COMPANYID: import.meta.env.NUXT_PUBLIC_COMPANY,
      COMPANY_NAME: import.meta.env.NUXT_PUBLIC_COMPANY_NAME,
      COMPANY_DESC: import.meta.env.NUXT_PUBLIC_COMPANY_DESC,

    }
  }
  ,

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  mdc: {
    highlight: {
      noApiRoute: false
    }
  },

  compatibilityDate: '2025-01-15',

  nitro: {
    prerender: {
      routes: ['/']
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
