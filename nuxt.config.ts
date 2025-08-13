// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  app: {
    head: {
      title: 'SCHOTT SQL-License Management',
    }
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxt/scripts',
    'vuetify-nuxt-module',
    'nuxt-lodash'
  ],
  vuetify: {
    vuetifyOptions: {
      /* vuetify options */
      theme: {
        defaultTheme: 'dark'
      }
    }
  },
  vite: {
    resolve: {
      alias: {
        '.prisma/client/index-browser': './node_modules/.prisma/client/index-browser.js',
      },
    }
  },
  nitro: {
    preset: "node-server",
    esbuild: {
      options: {
        target: "es2022",
      },
    },
    replace: {
      'import * as process': 'import * as processUnused',
    },
  },
  runtimeConfig: {
    DATABASE_URL: '',
  }
})