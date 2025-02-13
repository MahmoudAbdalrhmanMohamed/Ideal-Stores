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
      class="flex md:flex-row flex-col justify-center items-center flex-wrap gap-6 md:gap-8"
    >
      <div
        v-for="data in dataVal.data"
        :key="data.image"
        data-aos="fade-left"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="data.image"
          alt="slide"
          class="object-cover min-w-[168px] min-h-[64px] max-w-[168px] max-h-[64px]"
        />
      </div>
      <!-- <div
        data-aos="fade-right"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="na"
          alt="slide"
          class="object-cover min-w-[112px] min-h-[72px] max-w-[112px] max-h-[72px]"
        />
      </div>
      <div
        data-aos="fade-left"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="ta"
          alt="slide"
          class="object-cover min-w-[140px] min-h-[67px] max-w-[140px] max-h-[67px]"
        />
      </div>
      <div
        data-aos="fade-right"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="alm"
          alt="slide"
          class="object-cover min-w-[142px] min-h-[80px] max-w-[142px] max-h-[80px]"
        />
      </div>
      <div
        data-aos="fade-left"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="me"
          alt="slide"
          class="object-cover min-w-[158px] min-h-[86px] max-w-[158px] max-h-[86px]"
        />
      </div>
      <div
        data-aos="fade-right"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="et"
          alt="slide"
          class="object-cover min-w-[126px] min-h-[68px] max-w-[126px] max-h-[68px]"
        />
      </div>
      <div
        data-aos="fade-left"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="bo"
          alt="slide"
          class="object-cover min-w-[104px] min-h-[66px] max-w-[104px] max-h-[66px]"
        />
      </div>
      <div
        data-aos="fade-right"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="bg-white w-[141px] md:basis-[calc(100%/4-2rem)] h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
      >
        <v-lazy-image
          :src="ald"
          alt="slide"
          class="object-contain min-w-[141px] min-h-[57px] max-w-[141px] max-h-[57px]"
        />
      </div> -->
    </div>
  </LazyPublicGarySetion>
</template>

<script setup>
  // import al from "@/assets/clients/al.webp";
  // import ald from "@/assets/clients/ald.webp";
  // import et from "@/assets/clients/et.webp";
  // import me from "@/assets/clients/me.webp";
  // import alm from "@/assets/clients/alm.webp";
  // import bo from "@/assets/clients/bo.webp";
  // import na from "@/assets/clients/na.webp";
  // import qa from "@/assets/clients/qa.webp";
  // import ta from "@/assets/clients/ta.webp";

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
