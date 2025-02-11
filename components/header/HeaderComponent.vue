<template>
  <header class="w-full absolute z-20 overflow-x-hidden">
    <HeaderLargeHeaderTop class="hidden lg:flex" />
    <nav class="containerClass">
      <div
        class="border-b border-b-d9 pb-2 w-full flex items-center justify-between"
      >
        <NuxtLink
          class="flex gap-1 items-center"
          :class="locale === 'ar' ? 'flex-row-reverse text-left' : ''"
          :to="localePath('/')"
        >
          <img
            :src="logo"
            class="w-[40px] h-[100px] object-contain"
            loading="eager"
            alt="img"
          />
          <div>
            <p class="text-white text-xl font-bold tracking-[-1%] text-nowrap">
              Ideal Stores
            </p>
            <p class="text-white text-xs font-[300] tracking-[-1%]">
              Pharmaceutical<br />& medical co.
            </p>
          </div>
        </NuxtLink>

        <HeaderLargeHeader />
        <HeaderSmallHeader />
      </div>
    </nav>
  </header>
</template>

<script setup>
import logo from "@/assets/logo.webp";
const props = defineProps({
  color: {
    default: false,
  },
});
const localePath = useLocalePath();
useHead({
  link: [
    {
      rel: "preload",
      fetchpriority: "high",
      as: "image",
      href: logo,
      type: "image/webp",
    },
  ],
});
const { locale } = useI18n();
</script>
