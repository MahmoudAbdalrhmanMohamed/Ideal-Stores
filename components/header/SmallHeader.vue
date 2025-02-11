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

          <!-- Locale Switch -->
          <NuxtLink
            :to="switchLocalePath($t('locale'))"
            class="py-2 px-4 text-white hover:text-zero3 flex items-center transition-all duration-300"
            @click="toggleMenu"
          >
            <p class="mr-2">{{ $t("lang") }}</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2"
              />
            </svg>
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
