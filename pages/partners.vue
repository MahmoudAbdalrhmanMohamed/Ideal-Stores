<template>
  <section>
    <div class="h-[300px] md:h-[448px] relative w-full bg-two3">
      <div
        class="test w-full h-full object-cover absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2"
      ></div>
      <div class="containerClass relative z-10 w-full h-full">
        <div
          class="flex gap-4 flex-col items-start justify-end md:pb-16 pb-8 w-full h-full"
        >
          <p class="font-[400] text-white text-xl md:text-2xl tracking-[-1%]">
            {{ $t("pp") }}
          </p>
          <p class="font-[500] text-white text-3xl md:text-5xl tracking-[-1%]">
            {{ $t("Clients & Partners") }}
          </p>
        </div>
      </div>
    </div>

    <LazyHomePartners class="bg-white py-8 md:py-16" />
    <LazyHomeOurClientsPar />
  </section>
</template>

<script setup>
const { t, locale } = useI18n();
useSeoMeta({
  title: t("seoMega.home.title"), // Dynamically set based on language
  description: t("seoMega.home.description"), // Dynamically set based on language
  ogTitle: t("seoMega.home.title"),
  ogDescription: t("seoMega.home.description"),
  ogUrl: `https://medical-lake-pi.vercel.app/${locale.value}/partners`,
  ogImage: "https://medical-lake-pi.vercel.app/logo.webp",
  ogImageAlt: t("altText.logo"),
  ogSiteName: t("seoMega.home.title"),
  ogType: "website",
  ogImageType: "image/webp",
  ogImageUrl: "https://medical-lake-pi.vercel.app/logo.webp",
  ogLocale: locale.value,
  ogLocaleAlternate: locale.value === "en" ? "ar" : "en", // Alternate language
  twitterTitle: t("seoMega.home.title"),
  twitterDescription: t("seoMega.home.description"),
  twitterImage: "https://medical-lake-pi.vercel.app/logo.webp",
  twitterCard: "summary",
  fbAppId: "123456789",
});
</script>

<style scoped>
.test {
  background: linear-gradient(
    360deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.85) 100%
  );
}
</style>
