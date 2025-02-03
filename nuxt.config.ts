// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  i18n: {
    customRoutes: "config",
    langDir: "locales",
    baseUrl: "/",
    locales: [
      { code: "en", name: "English", file: "en.json", language: "en-US" },
      { code: "ar", name: "Arabic", file: "ar.json", language: "ar-SA" },
    ],
    defaultLocale: "en",
    strategy: "prefix",
  },
  modules: [
    "@nuxt/fonts",
    "@nuxtjs/i18n",
    "@formkit/auto-animate/nuxt",
    "nuxt-delay-hydration",
    "@nuxt/icon",
  ],

  devServer: {
    port: 6534,
  },
});