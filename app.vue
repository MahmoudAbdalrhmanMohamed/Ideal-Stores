<template>
  <main>
    <LazyNuxtRouteAnnouncer />
    <LazyNuxtLoadingIndicator />
    <!-- <VitePwaManifest /> -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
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
});
</script>

<style>
body {
  font-family: Inter;
}

/* .page-enter-active,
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
}  */
</style>
