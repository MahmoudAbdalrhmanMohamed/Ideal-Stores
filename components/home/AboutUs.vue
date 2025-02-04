<template>
  <LazyPublicGarySetion>
    <div
      class="flex justify-center md:flex-row flex-col items-center gap-4 md:gap-10 lg:gap-12 xl:gap-24"
    >
      <div class="relative">
        <v-lazy-image
          data-aos="fade-down-left"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          :src="one"
          alt="img"
          class="rounded-[12px] tooSmall:w-[300px] tooSmall:h-[250px] md:w-[400px] lg:w-[500px] md:h-[350px] lg:h-[514px]"
        />
        <v-lazy-image
          data-aos="fade-down-right"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          :src="two"
          alt="img"
          :class="
            locale === 'en'
              ? 'tooSmall:-right-3 md:-right-8 lg:-right-4 xl:-right-8 border-l-[10px] border-l-white'
              : 'tooSmall:-left-3 md:-left-8 lg:-left-4 xl:-left-8 border-r-[10px] border-r-white'
          "
          class="rounded-[12px] absolute hidden tooSmall:block tooSmall:-bottom-8 md:-bottom-8 lg:-bottom-8 border-t-[10px] border-t-white tooSmall:w-[150px] tooSmall:h-[150px] md:w-[200px] lg:w-[308px] h-[200px] lg:h-[300px]"
        />
      </div>
      <div class="space-y-2 md:space-y-4">
        <p
          class="text-one67 font-[400] text-lg"
          data-aos="fade-up"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
        >
          {{ $t("footer.aboutUs") }}
        </p>
        <p
          data-aos="fade-left"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          class="text-xl font-medium text-two9 md:text-3xl"
        >
          {{ $t("Healthcare Innovation Leader") }}
        </p>
        <div class="max-w-[650px] max-h-[315px] truncate text-wrap">
          <p
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            class="inline-block font-[300] text-two9 text-lg md:text-2xl"
          >
            {{ $t(`test`) }}
          </p>
        </div>
        <nuxt-link
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          :to="localePath('/about-us')"
          class="rounded-lg w-fit block border border-three3 text-three3 text-base font-medium hover:bg-three3 transition-all duration-300 hover:text-white py-4 px-6 md:px-8"
          >{{ $t("Learn More") }}</nuxt-link
        >
      </div>
    </div>
  </LazyPublicGarySetion>
</template>

<script setup>
import one from "@/assets/1.webp";
import two from "@/assets/2.webp";
const { locale } = useI18n();
import VLazyImage from "v-lazy-image";
const localePath = useLocalePath();
</script>
