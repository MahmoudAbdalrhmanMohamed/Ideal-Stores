<template>
  <section class="w-screen relative h-screen">
    <video
      :src="home"
      class="w-full h-full absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2 object-cover -z-20"
      autoplay
      muted
      playsinline
      loop
      preload="auto"
    ></video>
    <div
      class="test w-full h-full object-cover -z-10 absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2"
    ></div>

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
        class="mt-2 mb-8 text-white font-[300] text-center md:text-start text-lg md:text-2xl"
      >
        {{$t('Delivering high-quality pharmaceuticals, medical supplies, and')}}<br
          class="hidden md:block"
        />
        {{$t('innovative healthcare solutions across the MENA region.')}}
      </h1>

      <NuxtLink
        :to="localePath('/contact-us')"
        class="bg-zero3 hover:bg-transparent border border-zero3 hover:border-white transition-all duration-300 hover:text-white rounded py-4 px-6 md:px-8"
      >
        {{ $t("footer.contactUs") }}
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
import home from "@/assets/home.webm";

useHead({
  link: [
    {
      rel: "preload",
      fetchpriority: "high",
      as: "video",
      href: home,
      type: "video/webm",
    },
  ],
});

const localePath = useLocalePath();
const { locale } = useI18n();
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
