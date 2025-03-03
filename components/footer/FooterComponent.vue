<template>
  <footer class="bg-oned relative">
    <v-lazy-image :src="img" alt="img" class="absolute left-4 top-4" />
    <div class="containerClass relative z-10">
      <div
        class="grid py-4 md:py-8 grid-cols-1 gap-6 md:gap-8 justify-center items-center md:items-start md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <NuxtLink
          class="flex gap-1 relative justify-center md:-top-4 items-center"
          :to="localePath('/')"
          :class="
            locale === 'ar' ? 'flex-row-reverse text-left' : 'md:justify-start'
          "
        >
          <img
            :src="logo"
            class="object-contain w-[40px] h-[100px]"
            loading="eager"
            alt="img"
          />
          <div>
            <p class="text-white text-xl font-bold tracking-[-1%] text-nowrap">
              Ideal Stores
            </p>
            <p class="text-white font-[300] text-xs tracking-[-1%]">
              Pharmaceutical<br />& medical co.
            </p>
          </div>
        </NuxtLink>

        <div class="mx-auto w-fit md:mx-0">
          <p class="md:mb-6 mb-4 text-d9 text-xl font-semibold">
            {{ $t("footer.contactUs") }}
          </p>
          <div class="mt-4 md:mt-6 space-y-4">
            <NuxtLink
              external
              aria-label="link"
              :to="`tel:${data.data.phone_sa}`"
              class="flex items-center gap-1 text-seven7 transition-all duration-300 hover:text-zero3 font-[300] text-base"
            >
              <Icon name="material-symbols:call" size="1.5rem" />
              <p class="text-base font-[300]">{{ data.data.phone_sa }}</p>
            </NuxtLink>
            <NuxtLink
              external
              aria-label="link"
              :to="`tel:${data.data.phone_eg}`"
              class="flex items-center gap-1 text-seven7 font-[300] transition-all duration-300 hover:text-zero3 text-base"
            >
              <Icon name="material-symbols:call" size="1.5rem" />
              <p class="text-base font-[300]">{{ data.data.phone_eg }}</p>
            </NuxtLink>

            <NuxtLink
              external
              :to="`mailto:${data.data.email}`"
              aria-label="link"
              class="flex items-center gap-1 text-seven7 font-[300] transition-all duration-300 hover:text-zero3 text-base"
            >
              <Icon name="material-symbols:mail" size="1.5rem" />
              <p class="text-base font-[300]">{{ data.data.email }}</p>
            </NuxtLink>
          </div>
        </div>
        <div class="mx-auto w-fit md:mx-0">
          <p class="md:mb-6 mb-4 text-d9 text-xl font-semibold">
            {{ $t("Countries") }}
          </p>
          <div class="mt-4 md:mt-6 space-y-4">
            <div
              class="text-seven7 font-[300] transition-all duration-300 hover:text-zero3 text-base"
            >
              {{ $t("Saudi Arabia") }}
            </div>
            <div
              class="text-seven7 font-[300] transition-all duration-300 hover:text-zero3 text-base"
            >
              {{ $t("United Arab Emirates") }}
            </div>
            <div
              class="text-seven7 font-[300] transition-all duration-300 hover:text-zero3 text-base"
            >
              {{ $t("Egypt") }}
            </div>
          </div>
        </div>
        <div class="mx-auto w-fit md:mx-0">
          <p class="md:mb-6 mb-4 text-d9 text-xl font-semibold">
            {{ $t("Links") }}
          </p>
          <div class="mt-4 md:mt-6 space-y-4">
            <NuxtLink
              :to="localePath('/about-us')"
              aria-label="about-us"
              class="text-seven7 font-[300] transition-all duration-300 block hover:text-zero3 text-base"
            >
              {{ $t("footer.aboutUs") }}
            </NuxtLink>
            <!-- <NuxtLink
              :to="localePath('/products')"
              class="text-seven7 font-[300] transition-all duration-300 block hover:text-zero3 text-base"
            >
              {{ $t("products") }}
            </NuxtLink> -->
            <NuxtLink
              :to="localePath('/partners')"
              class="text-seven7 font-[300] transition-all duration-300 block hover:text-zero3 text-base"
            >
              {{ $t("Partners and Customers") }}
            </NuxtLink>
            <NuxtLink
              :to="localePath('/contact-us')"
              class="text-seven7 font-[300] transition-all duration-300 block hover:text-zero3 text-base"
            >
              {{ $t("footer.contactUs") }}
            </NuxtLink>
            <NuxtLink
              :to="localePath('/invest-with-us')"
              class="text-seven7 font-[300] transition-all duration-300 block hover:text-zero3 text-base"
            >
              {{ $t("invest with us") }}
            </NuxtLink>
            <!-- <NuxtLink
              :to="localePath('/blogs')"
              class="text-seven7 font-[300] transition-all duration-300 block hover:text-zero3 text-base"
            >
              {{ $t("blogs") }}
            </NuxtLink> -->
          </div>
        </div>
      </div>
    </div>
    <div class="bg-one9">
      <div class="py-4 containerClass">
        <div
          class="items-center flex gap-4 justify-center flex-col sm:flex-row sm:justify-between"
        >
          <div class="flex items-center gap-1 text-white font-[300]">
            <NuxtLink
              external
              target="_blank"
              aria-label="link"
              :to="data.data.facebook"
            >
              <Icon
                name="mdi:facebook-box"
                size="1.5rem"
                class="hover:text-zero3 transition-all duration-300 cursor-pointer object-contain"
              />
            </NuxtLink>
            <NuxtLink
              target="_blank"
              external
              aria-label="link"
              :to="data.data.instagram"
            >
              <Icon
                name="mingcute:instagram-fill"
                size="1.5rem"
                class="hover:text-zero3 transition-all duration-300 cursor-pointer object-contain"
              />
            </NuxtLink>
            <NuxtLink
              target="_blank"
              external
              aria-label="link"
              :to="data.data.linkedin"
            >
              <Icon
                name="cib:linkedin"
                size="1.25rem"
                class="hover:text-zero3 transition-all duration-300 cursor-pointer object-contain"
              />
            </NuxtLink>
            <NuxtLink
              target="_blank"
              external
              aria-label="link"
              :to="data.data.youtube"
            >
              <Icon
                name="uil:youtube"
                size="1.5rem"
                class="hover:text-zero3 transition-all duration-300 cursor-pointer object-contain"
              />
            </NuxtLink>
            <NuxtLink
              target="_blank"
              external
              aria-label="link"
              :to="data.data.twitter"
            >
              <Icon
                name="line-md:twitter-x"
                size="1.5rem"
                class="hover:text-zero3 transition-all duration-300 cursor-pointer object-contain"
              />
            </NuxtLink>
          </div>
          <div
            class="text-white text-base font-medium flex gap-2 items-center flex-wrap"
          >
            Made with ❤️ by
            <NuxtLink
              to="https://www.megatron-soft.com/en"
              external
              aria-label="megatron"
              class="underline inline-block transition-all duration-300 hover:text-three3"
              >MegaTron</NuxtLink
            >
            <svg
              width="1"
              height="17"
              viewBox="0 0 1 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line
                x1="0.5"
                y1="0.436523"
                x2="0.499999"
                y2="16.4365"
                stroke="white"
              />
            </svg>
            ISP © 2025
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import VLazyImage from "v-lazy-image";
import img from "@/assets/footer/footer.webp";
const localePath = useLocalePath();
const { locale } = useI18n();
import logo from "@/assets/logo.webp";

const config = useRuntimeConfig();
const url = config.public.ConstUrl;
const nuxtApp = useNuxtApp();
const { data } = await useLazyFetch(`${url}/settings`, {
  getCachedData: (key) => {
    return nuxtApp.payload.data[key] || nuxtApp.static.data[key];
  },
});
</script>

<style>
footer {
  font-family: Alexandria;
}
</style>
