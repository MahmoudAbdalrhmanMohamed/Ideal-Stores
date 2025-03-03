<template>
  <div>
    <h2 class="text-center text-three3 font-semibold text-lg md:text-2xl">
      {{ $t("Our Partners") }}
    </h2>
    <div
      v-if="data"
      class="grid grid-cols-1 NotTooSmall:grid-cols-2 place-items-center sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8 px-6 lg:px-16 xl:px-24 my-8"
    >
      <div
        v-for="da in data.data"
        :key="da"
        data-aos="zoom-in-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="da.image" alt="img" class="object-contain" />
      </div>
      <!-- <div
        data-aos="zoom-in-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="300"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="a" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="zoom-in-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="400"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="e" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="zoom-in-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="500"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="g" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="zoom-in-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="500"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="o" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="zoom-in-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="500"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="z" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="zoom-in-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="500"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="g" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="o" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="fade-up"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="z" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="w" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="fade-up"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="a" alt="img" class="object-cover" />
      </div>
      <div
        data-aos="fade-up"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="bg-white rounded-lg w-[148px] h-[148px] max-w-[148px] max-h-[148px] grid place-items-center place-content-center md:basis-[calc(100%/6-2rem)]"
      >
        <v-lazy-image :src="e" alt="img" class="object-cover" />
      </div> -->
    </div>
  </div>
</template>

<script setup>
import VLazyImage from "v-lazy-image";
const config = useRuntimeConfig();
const url = config.public.ConstUrl;
const nuxtApp = useNuxtApp();
const { data } = await useLazyFetch(`${url}/partners`, {
  getCacheData: (key) => {
    return nuxtApp.payload.data[key] || nuxtApp.static.data[key];
  },
});
</script>
