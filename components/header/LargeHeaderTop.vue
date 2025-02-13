<template>
  <div
    class="containerClass items-center py-2 z-10 justify-between bg-two5/35 shadow-topBlack"
  >
    <div class="flex items-center gap-2 xl:gap-4">
      <NuxtLink
        external
        target="_blank"
        aria-labe="link"
        :to="`tel:${data.data.phone_sa}`"
        class="flex items-center gap-1 text-white transition-all duration-300 hover:text-zero3"
      >
        <Icon name="material-symbols:call" size="1.5rem" />
        <p class="text-base font-medium">{{ data.data.phone_sa }}</p>
      </NuxtLink>
      <NuxtLink
        external
        target="_blank"
        :to="`mailto:${data.data.email}`"
        aria-label="link"
        class="flex items-center gap-1 text-white px-2 group xl:px-4 border-x border-x-white transition-all duration-300 hover:text-zero3"
      >
        <Icon name="material-symbols:mail" size="1.5rem" />
        <p
          class="text-base font-medium border-b group-hover:border-b-zero3 border-b-white"
        >
          {{ data.data.email }}
        </p>
      </NuxtLink>
      <div class="relative hidden xl:flex items-center gap-1">
        <div class="flex cursor-pointer items-center gap-1 text-white">
          <img :src="sa" class="w-[40px] h-[30px] object-contain" alt="img" />
          <p class="text-base font-medium">
            {{ $t("Saudi Arabia") }}
          </p>
          <!-- <Icon name="material-symbols:keyboard-arrow-down" /> -->
        </div>
        <div class="flex cursor-pointer items-center gap-1 text-white">
          <img :src="ua" class="w-[40px] h-[30px] object-contain" alt="img" />
          <p class="text-base font-medium">
            {{ $t("UAE") }}
          </p>
          <!-- <Icon name="material-symbols:keyboard-arrow-down" /> -->
        </div>
        <div class="flex cursor-pointer items-center gap-1 text-white">
          <img :src="eg" class="w-[40px] h-[30px] object-contain" alt="img" />
          <p class="text-base font-medium">
            {{ $t("egypt") }}
          </p>
          <!-- <Icon name="material-symbols:keyboard-arrow-down" /> -->
        </div>

        <!-- <transition name="fade">
          <div
            v-if="show"
            @click="toggleLanguage"
            class="absolute hover:bg-gray-400 transition-all duration-300 -bottom-14 z-20 rounded-lg px-4 py-3 left-1/2 -translate-x-1/2 flex bg-white cursor-pointer items-center gap-1 text-black"
          >
            <img
              :src="locale === 'en' ? us : eg"
              class="w-[40px] h-[30px] object-contain"
              alt="img"
            />
            <p class="text-base font-medium">
              {{ locale === "ar" ? $t("egypt") : $t("us") }}
            </p>
            <Icon name="material-symbols:keyboard-arrow-down" />
          </div>
        </transition> -->
      </div>
      <div ref="dropdownRef" class="relative flex xl:hidden items-center gap-1">
        <div
          class="flex cursor-pointer items-center gap-1 text-white"
          @click="toggleDropdown"
        >
          <img
            :src="countries[active].flag"
            class="w-[40px] h-[30px] object-contain"
            alt="flag"
          />
          <p class="text-base font-medium">{{ $t(countries[active].name) }}</p>
          <Icon name="material-symbols:keyboard-arrow-down" />
        </div>

        <transition name="fade">
          <div
            v-if="show"
            class="absolute w-40 bg-white top-full shadow-lg rounded-lg mt-2 z-20"
          >
            <ul class="py-2">
              <li
                v-for="(country, key) in countries"
                :key="key"
                @click="setActiveCountry(key)"
                class="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-200"
              >
                <img
                  :src="country.flag"
                  class="w-[30px] h-[20px] object-contain"
                  alt="flag"
                />
                <span>{{ $t(country.name) }}</span>
              </li>
            </ul>
          </div>
        </transition>
      </div>
    </div>

    <div class="flex items-center gap-2 xl:gap-4">
      <div class="flex items-center gap-1 text-white">
        <NuxtLink
          :to="switchLocalePath($t('locale'))"
          class="text-base font-[300] alx block transition-all duration-300 hover:text-zero3"
        >
          {{ locale === "en" ? "العربية" : "English" }}
        </NuxtLink>
      </div>

      <div
        class="flex items-center gap-1 text-white"
        :class="
          locale === 'en'
            ? 'pl-4 border-l border-l-white'
            : 'pr-4 border-r border-r-white'
        "
      >
        <NuxtLink
          external
          target="_blank"
          aria-label="link"
          :to="`${data.data.facebook}`"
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
          :to="`${data.data.instagram}`"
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
          :to="`${data.data.linkedin}`"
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
          :to="`${data.data.youtube}`"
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
          :to="`${data.data.twitter}`"
        >
          <Icon
            name="line-md:twitter-x"
            size="1.5rem"
            class="hover:text-zero3 transition-all duration-300 cursor-pointer object-contain"
          />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import eg from "@/assets/top/eg.svg";
import us from "@/assets/top/us.svg";
import ua from "@/assets/top/ua.svg";
import sa from "@/assets/top/sa.svg";

const active = ref("sa");
const show = ref(false);
const dropdownRef = ref(null);

const toggleDropdown = () => {
  show.value = !show.value;
};

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    show.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});

const switchLocalePath = useSwitchLocalePath();
const { locale } = useI18n();

const countries = {
  sa: { name: "Saudi Arabia", flag: sa },
  ua: { name: "UAE", flag: ua },
  eg: { name: "egypt", flag: eg },
};
const setActiveCountry = (key) => {
  active.value = key;
  show.value = false;
};

const config = useRuntimeConfig();
const url = config.public.ConstUrl;
const nuxtApp = useNuxtApp();
const { data } = await useLazyFetch(`${url}/settings`, {
  getCachedData: (key) => {
    return nuxtApp.payload.data[key] || nuxtApp.static.data[key];
  },
});

</script>

<style scoped>
.fade-enter-from,
.fade-leave-to {
  filter: blur(1rem);
  opacity: 0;
}
.fade-enter-to,
.fade-leave-from {
  filter: blur(0);
  opacity: 1;
}
.fade-enter-active,
.fade-leave-active {
  transition: 0.5s;
}
.alx {
  font-family: Alexandria;
}
</style>
