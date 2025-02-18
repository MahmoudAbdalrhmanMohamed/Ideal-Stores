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
    "@nuxt/ui",
    "nuxt-aos",
    "@vueuse/nuxt",
    "@nuxtjs/seo",
    "@nuxtjs/device",
  ],

  devServer: {
    port: 6534,
  },

  app: {
    head: {
      link: [
        { rel: "icon", type: "image/webp", href: "/logo.webp" },
        {
          rel: "apple-touch-icon",
          href: "/logo.webp",
          type: "image/webp",
        },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
  },
  routeRules: {
    "/": { prerender: true },
  },
  nitro: {
    prerender: {
      routes: ["/"],
    },
  },
  colorMode: {
    preference: "light",
  },
  delayHydration: {
    mode: "init",
  },
  aos: {
    once: true,
  },
  runtimeConfig: {
    public: {
      ConstUrl: process.env.NUXT_PUBLIC_CONSTURL,
    },
  },
  site: {
    name: "Innovating Healthcare Solutions Ideal Stores",
    description: "Innovating Healthcare Solutions Ideal Stores",
    url: "https://www.idealstores.com.sa",
    defaultLocale: "en",
    indexable: true,
    trailingSlash: true,
    canonical: "https://www.idealstores.com.sa",
  },
  experimental: {
    inlineRouteRules: true,
  },
});
