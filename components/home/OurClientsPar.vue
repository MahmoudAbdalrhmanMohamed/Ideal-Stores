<template>
  <LazyPublicGarySetion>
    <p
      data-aos="fade-up"
      data-aos-duration="300"
      data-aos-easing="ease-out-cubic"
      data-aos-delay="100"
      class="text-center alx mb-4 md:mb-8 text-zero3 font-[400] text-xl md:text-2xl capitalize"
    >
      {{ $t("Our Clients") }}
    </p>

    <div
      v-if="dataVal"
      class="flex md:flex-row flex-col justify-center items-center flex-wrap gap-6 md:gap-8"
    >
      <div
        v-for="data in dataVal.data"
        :key="data.image"
        data-aos="fade-left"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] rounded-lg shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="data.image"
          alt="slide"
          class="object-contain h-[148px] rounded-lg"
        />
      </div>
    </div>
  </LazyPublicGarySetion>
</template>

<script setup>
import VLazyImage from "v-lazy-image";

const config = useRuntimeConfig();
const url = config.public.ConstUrl;
const nuxtApp = useNuxtApp();
const { data: dataVal } = await useLazyFetch(`${url}/clients`, {
  getCachedData: (key) => {
    return nuxtApp.payload.data[key] || nuxtApp.static.data[key];
  },
});
</script>
<style>
.alx {
  font-family: Alexandria;
}
</style>
