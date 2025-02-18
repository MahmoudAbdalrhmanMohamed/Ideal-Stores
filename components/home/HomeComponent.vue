<template>
  <section class="w-screen relative h-screen">
    <template v-if="$device.isMobile">
      <img
        :src="poster"
        class="w-full h-full absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2 object-cover -z-20"
        :class="{ hidden: videoLoaded }"
        alt="Hero background"
        loading="eager"
      />

      <video
        ref="videoRef"
        :src="homeV2"
        :poster="poster"
        class="w-full h-full absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2 object-cover -z-30"
        :class="{ 'opacity-0': !videoLoaded }"
        muted
        playsinline
        preload="metadata"
        @loadeddata="onVideoLoaded"
      ></video>
    </template>

    <!-- Desktop remains unchanged for optimal performance -->
    <template v-else>
      <video
        :src="home"
        :poster="poster"
        class="w-full h-full absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2 object-cover -z-20"
        autoplay
        muted
        preload="auto"
        loop
        playsinline
      ></video>
    </template>

    <div
      class="test w-full h-full object-cover -z-10 absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2"
    ></div>
    <div
      v-if="$device.isDesktop"
      :class="locale === 'en' ? 'right-8' : 'left-8'"
      class="absolute hidden lg:block bottom-20 md:bottom-40 space-y-4 text-white"
    >
      <Icon name="gg:mouse" size="2rem" />
      <p class="font-medium text-base">{{ $t("scroll down") }}</p>
    </div>
    <NuxtLink
      :to="data?.data?.whatsapp"
      external
      target="_blank"
      aria-label="link"
      :class="locale === 'en' ? 'right-12' : 'left-12'"
      class="fixed w-[41px] h-[41px] md:w-[82px] md:h-[82px] bottom-8 md:bottom-16 z-[200] space-y-4"
    >
      <video
        :src="whatsapp"
        autoplay
        muted
        playsinline
        loop
        preload="auto"
      ></video>
    </NuxtLink>
    <div
      class="containerClass flex flex-col items-center md:items-start justify-center md:justify-end md:pb-12 w-full h-full"
    >
      <div
        class="bg-black/50 text-white leading-4 md:leading-[34px] md:text-[28px] text-lg w-fit h-fit p-4"
        :class="
          locale === 'en'
            ? 'border-l-[5px] border-l-zero1'
            : 'border-l-[5px] border-l-zero1'
        "
      >
        {{ $t("idealStores") }}
      </div>

      <div
        class="text-white py-4 font-medium text-2xl text-center md:text-start md:text-[56px] md:leading-[68px]"
      >
        {{ $t("innovatingHealthcare") }}
      </div>
      <h1
        class="mt-2 mb-8 max-w-[300px] md:max-w-[709px] mx-auto md:mx-0 text-white font-[300] text-center md:text-start text-lg md:text-2xl"
      >
        {{ $t("Delivering") }}
      </h1>

      <div class="flex md:flex-row flex-col items-center gap-4">
        <NuxtLink
          :to="localePath('/contact-us')"
          class="bg-zero3 hover:bg-transparent font-medium border text-zero0 border-zero3 hover:border-white transition-all duration-300 hover:text-white rounded py-4 px-6 md:px-8"
        >
          {{ $t("herocontactUs") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/invest-with-us')"
          class="bg-two5/[65%] hover:bg-transparent font-medium text-zero3 border border-zero3 hover:border-white transition-all duration-300 hover:text-white rounded py-4 px-6 md:px-8"
        >
          {{ $t("Invest With Us") }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import homeV2 from "@/assets/homeV2.mp4";
import home from "@/assets/home.webm";
import whatsapp from "@/assets/whatsapp.webm";
import poster from "@/assets/poster.webp";

const { isMobile } = useDevice();
if (!isMobile) {
  useHead({
    link: [
      {
        rel: "preload",
        fetchpriority: "high",
        as: "video",
        href: home,
        type: "video/webm",
      },
      {
        rel: "preload",
        fetchpriority: "high",
        as: "video",
        href: whatsapp,
        type: "video/webm",
      },
    ],
  });
} else {
  useHead({
    link: [
      {
        rel: "preload",
        fetchpriority: "high",
        as: "image",
        href: poster,
        type: "image/webp",
      },
    ],
  });
}
const localePath = useLocalePath();
const { locale } = useI18n();
const config = useRuntimeConfig();
const url = config.public.ConstUrl;
const nuxtApp = useNuxtApp();
const { data } = await useLazyFetch(`${url}/settings`, {
  getCachedData: (key) => {
    return nuxtApp.payload.data[key] || nuxtApp.static.data[key];
  },
});

const videoRef = ref(null);
const videoLoaded = ref(false);
const onVideoLoaded = () => {
  if (isMobile) {
    videoLoaded.value = true;
    videoRef.value?.play().catch(() => {
      // Fallback to poster image if video fails to play
      videoLoaded.value = false;
    });
  }
};
</script>

<style scoped>
.test {
  background: linear-gradient(
    360deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.6) 100%
  );
}
</style>
