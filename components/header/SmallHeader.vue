<template>
  <div class="lg:hidden">
    <!-- Hamburger Icon -->
    <transition name="fade">
      <svg
        v-show="!show"
        @click="toggleMenu"
        class="cursor-pointer my-auto text-ea"
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
      >
        <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
      </svg>
    </transition>

    <!-- Menu Overlay (Teleported) -->
    <teleport to="#teleports">
      <transition name="fade">
        <div
          v-show="show"
          class="fixed space-y-1 right-0 top-0 z-[100] bg-color14 font-bold text-[20px] w-[70vw] min-h-full text-white flex flex-col justify-center items-start p-5 shadow-lg"
        >
          <!-- Navigation Links -->
          <NuxtLink
            :to="localePath('/')"
            class="py-2 px-4 text-white hover:text-zero3 transition-all duration-300"
            @click="toggleMenu"
          >
            {{ $t("footer.home") }}
          </NuxtLink>

          <NuxtLink
            :to="localePath('/about-us')"
            aria-label="about-us"
            class="py-2 px-4 text-white hover:text-zero3 transition-all duration-300"
            @click="toggleMenu"
          >
            {{ $t("footer.aboutUs") }}
          </NuxtLink>
          <!-- <NuxtLink
            :to="localePath('/products')"
            class="py-2 px-4 text-white hover:text-zero3 transition-all duration-300"
            @click="toggleMenu"
          >
            {{ $t("products") }}
          </NuxtLink> -->
          <NuxtLink
            :to="localePath('/partners')"
            class="py-2 px-4 text-white hover:text-zero3 transition-all duration-300"
            @click="toggleMenu"
          >
            {{ $t("Partners and Customers") }}
          </NuxtLink>
          <NuxtLink
            :to="localePath('/careers')"
            class="py-2 px-4 text-white hover:text-zero3 transition-all duration-300"
            @click="toggleMenu"
          >
            {{ $t("careers") }}
          </NuxtLink>
          <NuxtLink
            :to="localePath('/invest-with-us')"
            class="py-2 px-4 text-white hover:text-zero3 transition-all duration-300"
            @click="toggleMenu"
          >
            {{ $t("invest with us") }}
          </NuxtLink>

          <NuxtLink
            :to="localePath('/contact-us')"
            class="py-2 px-4 text-white hover:text-zero3 transition-all duration-300"
            @click="toggleMenu"
          >
            {{ $t("herocontactUs") }}
          </NuxtLink>
          <!-- <NuxtLink
            :to="localePath('/blogs')"
            class="py-2 px-4 text-white hover:text-zero3 transition-all duration-300"
            @click="toggleMenu"
          >
            {{ $t("blogs") }}
          </NuxtLink> -->

          <!-- Locale Switch -->
          <NuxtLink
            :to="switchLocalePath($t('locale'))"
            class="py-2 px-4 text-white hover:text-zero3 flex items-center transition-all duration-300"
            @click="toggleMenu"
          >
            {{ locale === "en" ? "العربية" : "English" }}
          </NuxtLink>
        </div>
      </transition>
      <!-- Close Icon -->
      <svg
        class="cursor-pointer my-auto text-white z-[101] fixed top-4 right-4"
        @click="toggleMenu"
        v-show="show"
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"
        />
      </svg>
      <!-- Overlay -->
      <div
        v-show="show"
        class="bg-[rgba(0,0,0,0.3)] backdrop-blur-lg fixed top-0 left-0 min-w-full min-h-full z-[99]"
        @click="toggleMenu"
      ></div>
    </teleport>
  </div>
</template>

<script setup>
const show = ref(false);
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();

const toggleMenu = () => {
  show.value = !show.value;
};
const { locale } = useI18n();
</script>

<style scoped>
.fade-enter-from,
.fade-leave-to {
  transform: translateX(100px);
  opacity: 0;
}
.fade-enter-to,
.fade-leave-from {
  transform: translateX(0);
  opacity: 1;
}
.fade-enter-active,
.fade-leave-active {
  transition: 0.5s;
}
</style>
