<template>
  <div>
    <LazyHomeComponent />
    <LazyHomeAboutUs />
    <LazyHomeSquares />
    <LazyHomeOffer />
    <LazyHomeStandards />
    <LazyHomeOurClients />
    <!-- <LazyHomeProducts /> -->
    <LazyHomeGallery />
    <LazyHomeForm />
  </div>
</template>
<script setup>
const { t, locale } = useI18n();
useSeoMeta({
  title: t("seoMega.home.title"), // Dynamically set based on language
  description: t("seoMega.home.description"), // Dynamically set based on language
  ogTitle: t("seoMega.home.title"),
  ogDescription: t("seoMega.home.description"),
  ogUrl: `https://medical-lake-pi.vercel.app/${locale.value}`,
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

defineRouteRules({
  prerender: true,
});
</script>
