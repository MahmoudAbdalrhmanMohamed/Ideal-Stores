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
            {{ $t("pp3") }}
          </p>
          <p class="font-[500] text-white text-3xl md:text-5xl tracking-[-1%]">
            {{ $t("footer.aboutUs") }}
          </p>
        </div>
      </div>
    </div>

    <LazyHomeSquares />

    <LazyPublicGarySetion class="mt-8">
      <div class="relative">
        <v-lazy-image
          data-aos="fade-right"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          :src="one"
          alt="img"
          class="rounded-[12px] w-full md:h-[350px] lg:h-[514px]"
        />
        <v-lazy-image
          data-aos="fade-left"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          :src="two"
          alt="img"
          class="rounded-r-[12px] absolute border-l-[10px] border-l-white -bottom-0 -right-0 border-t-[10px] border-t-white w-[200px] z-10 md:w-[302px] aspect-square"
        />
      </div>
      <p
        data-aos="fade-up"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="text-two9 font-medium text-xl pb-2 md:pb-4 pt-6 md:pt-8 md:text-3xl"
      >
        {{ $t("Healthcare Innovation Leader") }}
      </p>
      <p
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="100"
        class="max-w-[1280px] text-two9 font-[300] text-lg md:text-2xl"
      >
        {{ $t("desthre") }}
      </p>
    </LazyPublicGarySetion>

    <div class="bg-fb py-8 md:py-[104px]">
      <div class="containerClass">
        <p
          data-aos="fade-left"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          class="text-center font-semibold text-2xl text-zero3 capitalize"
        >
          {{ $t("Our Team") }}
        </p>
        <p
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          class="text-center capitalize text-two9 text-xl font-semibold pt-4 pb-8 md:text-3xl"
        >
          {{ $t("Meet the team behind ISP") }}
        </p>
        <p
          data-aos="fade-up"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          class="text-center capitalize text-six6 max-w-[768px] mx-auto text-base font-[400] pb-8 md:text-lg"
        >
          {{ $t("desdes54") }}
        </p>

        <div
          class="flex flex-warp pt-24 flex-col md:flex-row justify-center gap-4 md:gap-6"
        >
          <div
            data-aos="fade-down"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            class="space-y-2 text-center md:basis-[calc(100%/3-12px)] transition-all duration-300 hover:shadow-lg rounded-lg p-4"
          >
            <v-lazy-image
              :src="one1"
              alt="img"
              class="rounded-full object-cover w-[200px] h-[200px] mx-auto md:w-[300px] md:h-[300px]"
            />
            <div class="space-y-1 text-center">
              <p class="text-one0 font-semibold text-xl md:text-2xl">
                John W Harrington
              </p>
              <p class="text-three3 font-medium text-lg md:text-xl">
                {{ $t("Development Director") }}
              </p>
            </div>
            <!-- <p class="text-six6 font-[400] text-sm md:text-base">
              {{ $t("desabout") }}
            </p> -->
            <v-lazy-image
              :src="four"
              alt="img"
              class="object-cover mx-auto py-4 rounded-bl-lg"
            />
          </div>
          <div
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            class="space-y-2 text-center relative md:-top-24 md:basis-[calc(100%/3-1.5rem)] transition-all duration-300 hover:shadow-lg rounded-lg p-4"
          >
            <v-lazy-image
              :src="two2"
              alt="img"
              class="rounded-full object-cover w-[200px] h-[200px] mx-auto md:w-[300px] md:h-[300px]"
            />
            <div class="space-y-1 text-center">
              <p class="text-one0 font-semibold text-xl md:text-2xl">
                Dr. Kamel Deraz
              </p>
              <p class="text-three3 font-medium text-lg md:text-xl">
                {{ $t("Director General") }}
              </p>
            </div>
            <!-- <p class="text-six6 font-[400] text-sm md:text-base">
              {{ $t("KamalDes") }}
            </p> -->
            <v-lazy-image
              :src="four"
              alt="img"
              class="object-cover mx-auto py-4 rounded-bl-lg"
            />
          </div>
          <div
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            class="space-y-2 text-center md:basis-[calc(100%/3-1.5rem)] transition-all duration-300 hover:shadow-lg rounded-lg p-4"
          >
            <v-lazy-image
              :src="three3"
              alt="img"
              class="rounded-full object-cover w-[200px] h-[200px] mx-auto md:w-[300px] md:h-[300px]"
            />
            <div class="space-y-1 text-center">
              <p class="text-one0 font-semibold text-xl md:text-2xl">
                Dr. Ahmed Kamel
              </p>
              <p class="text-three3 font-medium text-lg md:text-xl">
                {{ $t("Dental Line Manager") }}
              </p>
            </div>
            <!-- <p class="text-six6 font-[400] text-sm md:text-base">
              {{ $t("desabout") }}
            </p> -->
            <v-lazy-image
              :src="four"
              alt="img"
              class="object-cover mx-auto py-4 rounded-bl-lg"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import one from "@/assets/1.webp";
import two from "@/assets/2.webp";
const { locale, t } = useI18n();
import VLazyImage from "v-lazy-image";
const localePath = useLocalePath();

import one1 from "@/assets/about/1.webp";
import two2 from "@/assets/about/2.webp";
import three3 from "@/assets/about/3.webp";
import four from "@/assets/about/4.svg";

useSeoMeta({
  title: t("seoMega.about.title"), // Dynamically set based on language
  description: t("seoMega.about.description"), // Dynamically set based on language
  ogTitle: t("seoMega.about.title"),
  ogDescription: t("seoMega.about.description"),
  ogUrl: `https://medical-lake-pi.vercel.app/${locale.value}/about-us`,
  ogImage: "https://medical-lake-pi.vercel.app/logo.webp",
  ogImageAlt: t("altText.logo"),
  ogSiteName: t("seoMega.about.title"),
  ogType: "website",
  ogImageType: "image/webp",
  ogImageUrl: "https://medical-lake-pi.vercel.app/logo.webp",
  ogLocale: locale.value,
  ogLocaleAlternate: locale.value === "en" ? "ar" : "en", // Alternate language
  twitterTitle: t("seoMega.about.title"),
  twitterDescription: t("seoMega.about.description"),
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
