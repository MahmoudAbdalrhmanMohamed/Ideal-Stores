<template>
  <LazyPublicWhiteSetion>
    <div>
      <p class="text-three3 text-lg font-[400]">
        {{ $t("Pioneering the Future of Healthcare") }}
      </p>
      <div class="flex items-center relative justify-between gap-8 lg:gap-0">
        <div class="space-y-8">
          <div class="space-y-8">
            <div class="flex items-center gap-4 pt-8">
              <v-lazy-image :src="vision" alt="img" />
              <p class="font-medium text-two9 text-2xl md:text-3xl">
                {{ $t("Our Vision") }}
              </p>
            </div>
            <p class="text-seven2 max-w-[633px] font-[400] text-xl md:text-2xl">
              {{ $t("des1") }}
            </p>
          </div>
          <div class="space-y-8">
            <div class="flex items-center gap-4 pt-8">
              <v-lazy-image :src="mission" alt="img" />
              <p class="font-medium text-two9 text-2xl md:text-3xl">
                {{ $t("Our Mission") }}
              </p>
            </div>
            <p class="text-seven2 max-w-[633px] font-[400] text-xl md:text-2xl">
              {{ $t("des2") }}
            </p>
          </div>
        </div>
        <div
          class="absolute xl:block hidden w-fit"
          :class="locale === 'en' ? '-right-12' : '-left-12'"
        >
          <div
            :class="locale === 'en' ? '-right-[28rem]' : '-left-[28rem]'"
            class="bg-three3 grid relative mb-4 justify-center items-end w-[320px] h-[300px] custom-triangle"
          >
            <p
              class="text-white md:leading-[42px] pb-24 font-medium text-xl md:text-[34px]"
            >
              {{ $t("Identity") }}
            </p>
          </div>
          <div class="flex w-fit items-center gap-1">
            <div
              :class="locale === 'en' ? '-right-72' : '-left-72'"
              class="bg-three3 grid relative justify-center items-end w-[305px] h-[300px] custom-triangle"
            >
              <p
                class="text-white md:leading-[42px] pb-24 font-medium text-xl md:text-[34px]"
              >
                {{ $t("Aspiration") }}
              </p>
            </div>
            <div
              :class="locale === 'en' ? '-right-36' : '-left-36'"
              class="bg-zero3 rotate-180 relative grid justify-center items-end w-[305px] h-[300px] custom-triangle"
            >
              <p
                class="text-white rotate-180 md:leading-[42px] pt-24 font-medium text-xl md:text-[34px]"
              >
                {{ $t("Strength") }}
              </p>
            </div>
            <div
              class="bg-three3 grid justify-center items-end w-[305px] h-[300px] custom-triangle"
            >
              <p
                class="text-white md:leading-[42px] pb-24 font-medium text-xl md:text-[34px]"
              >
                {{ $t("Value") }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </LazyPublicWhiteSetion>
</template>

<script setup>
import vision from "@/assets/vision.svg";
import mission from "@/assets/mission.svg";
import VLazyImage from "v-lazy-image";
const { locale } = useI18n();
</script>
