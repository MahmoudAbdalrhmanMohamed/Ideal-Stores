<template>
  <LazyPublicGarySetion>
    <h2
      data-aos="fade-down"
      data-aos-duration="300"
      data-aos-easing="ease-out-cubic"
      data-aos-delay="200"
      class="text-center font-semibold text-2xl text-zero3 capitalize"
    >
      {{ $t("gallery") }}
    </h2>
    <p
      data-aos="fade-left"
      data-aos-duration="300"
      data-aos-easing="ease-out-cubic"
      data-aos-delay="200"
      class="text-center capitalize text-two9 text-xl font-semibold pt-3 pb-2 md:text-3xl"
    >
      {{ $t("Discover Our Gallery") }}
    </p>
    <p
      data-aos="fade-right"
      data-aos-duration="300"
      data-aos-easing="ease-out-cubic"
      data-aos-delay="200"
      class="text-center capitalize text-six6 max-w-[768px] mx-auto text-base font-[400] pt-3 pb-6 md:text-lg"
    >
      {{ $t("desdes3") }}
    </p>

    <Swiper
      class="mt-8 mb-4 md:my-8"
      :loop="true"
      :speed="2000"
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
          spaceBetween: 30,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 40,
        },
        1280: {
          slidesPerView: 5,
          spaceBetween: 50,
        },
      }"
      :spaceBetween="20"
      :modules="[Navigation,Autoplay]"
    >
      <SwiperSlide v-for="(slide, index) in 8" :key="index">
        <div
          data-aos="fade-down"
          :data-aos-duration="index * 100"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          class="grid place-items-center place-content-center"
        >
          <v-lazy-image
            :src="al"
            alt="slide"
            class="object-cover rounded-lg h-full"
          />
        </div>
      </SwiperSlide>
    </Swiper>
  </LazyPublicGarySetion>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation,Autoplay } from "swiper/modules";
import "swiper/css";

import al from "@/assets/products/img.webp";

import VLazyImage from "v-lazy-image";
</script>
