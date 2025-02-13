<template>
  <LazyPublicGarySetion>
    <p
      class="text-center alx mb-4 md:mb-8 text-zero3 font-[400] text-xl md:text-2xl capitalize"
    >
      {{ $t("Our Clients") }}
    </p>

    <Swiper
      :loop="true"
      :speed="1000"
      :autoplay="{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      }"
      :breakpoints="{
        0: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        789: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 30,
        },
        1280: {
          slidesPerView: 6,
          spaceBetween: 30,
        },
      }"
      :spaceBetween="20"
      :modules="[Navigation, Autoplay]"
    >
      <SwiperSlide v-for="(slide, index) in data" :key="index">
        <div
          data-aos="fade-up"
          :data-aos-duration="index * 100"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          class="bg-white h-[80px] rounded-full shadow-slide grid place-items-center place-content-center"
        >
          <v-lazy-image
            :src="slide"
            alt="slide"
            :class="
              slide === na
                ? 'min-w-[112px] min-h-[72px] max-w-[112px] max-h-[72px]'
                : slide === bo
                ? 'min-w-[104px] min-h-[66px] max-w-[104px] max-h-[66px]'
                : 'min-w-[162px] min-h-[66px] max-w-[162px] max-h-[66px]'
            "
            class="object-cover"
          />
        </div>
      </SwiperSlide>
    </Swiper>
  </LazyPublicGarySetion>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";

import al from "@/assets/clients/al.webp";
import alm from "@/assets/clients/alm.webp";
import bo from "@/assets/clients/bo.webp";
import na from "@/assets/clients/na.webp";
import qa from "@/assets/clients/qa.webp";
import ta from "@/assets/clients/ta.webp";

const data = ref([al, na, ta, alm, qa, bo, al, na, ta, alm, qa, bo]);
import VLazyImage from "v-lazy-image";

// const config = useRuntimeConfig();
// const url = config.public.ConstUrl;
// const nuxtApp = useNuxtApp();
// const { data: dataVal } = useLazyFetch(`${url}/clients`, {
//   getCachedData: (key) => {
//     return nuxtApp.payload.data[key] || nuxtApp.static.data[key];
//   },
// });
// console.log(dataVal.value);

</script>
<style>
.alx {
  font-family: Alexandria;
}
</style>
