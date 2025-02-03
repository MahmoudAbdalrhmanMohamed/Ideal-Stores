<template>
  <div class="flex justify-center items-center gap-4 lg:gap-6 xl:gap-11">
    <div class="relative">
      <v-lazy-image
        :src="one"
        alt="img"
        class="rounded-[12px] tooSmall:w-[300px] tooSmall:h-[250px] md:w-[400px] lg:w-[500px] md:h-[350px] lg:h-[514px]"
      />
      <v-lazy-image
        :src="two"
        alt="img"
        :class="
          locale === 'en'
            ? 'tooSmall:-right-3 md::-right-16 lg:-right-8 border-l-[10px] border-l-white'
            : 'tooSmall:-left-3 md:-left-16 lg:-left-8 border-r-[10px] border-r-white'
        "
        class="rounded-[12px] absolute hidden tooSmall:block tooSmall:-bottom-8 md:-bottom-16 lg:-bottom-8 border-t-[10px] border-t-white tooSmall:w-[150px] tooSmall:h-[150px] md:w-[200px] lg:w-[308px] h-[200px] lg:h-[300px]"
      />
    </div>
    <div></div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: "gray-layout",
});

import one from "@/assets/1.webp";
import two from "@/assets/2.webp";
const { locale } = useI18n();
import VLazyImage from "v-lazy-image";
</script>
