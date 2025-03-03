<template>
  <main>
    <LazyNuxtRouteAnnouncer />
    <LazyNuxtLoadingIndicator />
    <!-- <VitePwaManifest /> -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <LazyUNotifications
      class="text-gray-50"
      :class="'top-6 md:top-0 right-0'"
      :timeout="0"
      color="#111827"
    >
      <template #title="{ title }">
        <span v-html="title" />
      </template>
    </LazyUNotifications>
  </main>
</template>

<script setup>
const { locale } = useI18n();
useHead({
  bodyAttrs: {
    class: "overflow-x-hidden",
  },
  htmlAttrs: {
    lang: locale,
  },
  meta: [
    {
      name: "google-site-verification",
      content: "9H6Kj-xBCncY4t6h80O7AoLpo6uIw0FuN2zwoDnUFFw",
    },
  ],
});
</script>

<style>
body {
  font-family: Inter;
}

.page-enter-active,
.page-leave-active {
  transition: all 0.3s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
  transform: translateY(100px);
}
.page-enter-to,
.page-leave-from {
  opacity: 1;
  filter: blur(0);
  transform: translateY(0);
}
</style>
