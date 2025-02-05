<template>
  <LazyPublicWhiteSetion>
    <p
      data-aos="fade-up"
      data-aos-duration="300"
      data-aos-easing="ease-out-cubic"
      data-aos-delay="200"
      class="text-one0 text-xl font-semibold tracking-[-2%] text-center md:text-3xl"
    >
      {{ $t("Get in touch") }}
    </p>
    <p
      data-aos="fade-down"
      data-aos-duration="300"
      data-aos-easing="ease-out-cubic"
      data-aos-delay="200"
      class="text-six6 text-sm font-[400] tracking-[-2%] text-center md:text-xl my-4"
    >
      {{ $t("Our friendly team would love to hear from you") }}
    </p>

    <VeeForm
      @submit="submit"
      v-slot="{ isSubmitting }"
      class="flex flex-col items-center mx-auto my-8 justify-center w-full gap-4 lg:gap-6 lg:max-w-[730px]"
    >
      <div
        class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
      >
        <div v-auto-animate class="w-full space-y-2">
          <label
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="name"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("First name") }}</label
          >
          <VeeField
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            :placeholder="$t('First name')"
            rules="required|alphaSpaces|min:4|max:50"
            name="name"
            id="name"
            type="text"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
          <VeeErrorMessage name="name" class="text-red-600 text-lg" />
        </div>
        <div v-auto-animate class="w-full space-y-2">
          <label
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="last"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Last name") }}</label
          >
          <VeeField
            data-aos="fade-down"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            :placeholder="$t('Last name')"
            rules="required|alphaSpaces|min:4|max:50"
            name="last"
            id="last"
            type="text"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
          <VeeErrorMessage name="last" class="text-red-600 text-lg" />
        </div>
      </div>

      <div v-auto-animate class="w-full space-y-2">
        <label
          data-aos="fade-left"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          for="Email"
          class="text-three4 text-sm font-medium capitalize"
          >{{ $t("Email") }}</label
        >
        <VeeField
          data-aos="fade-right"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          :placeholder="'you@example.com'"
          rules="required|email|min:4|max:70"
          name="Email"
          id="Email"
          type="email"
          class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
        />
        <VeeErrorMessage name="Email" class="text-red-600 text-lg" />
      </div>

      <!-- Phone Number Input with Country Code Dropdown -->
      <div v-auto-animate class="w-full space-y-2">
        <label
          data-aos="fade-right"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          for="phone"
          class="text-three4 text-sm font-medium capitalize"
          >{{ $t("Phone Number") }}</label
        >
        <div
          data-aos="fade-left"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          class="flex gap-2"
        >
          <!-- Country Code Dropdown -->
          <div class="relative w-1/3">
            <button
              type="button"
              @click="toggleDropdown"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4 flex items-center justify-between"
            >
              {{ selectedCountry.short }}
              <svg
                class="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </button>
            <div
              v-if="isDropdownOpen"
              class="absolute z-10 mt-1 w-full bg-white border border-d0 shadow-form rounded-lg"
            >
              <ul>
                <li
                  v-for="country in countries"
                  :key="country.code"
                  @click="selectCountry(country)"
                  class="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {{ country.name }} ({{ country.code }})
                </li>
              </ul>
            </div>
          </div>
          <!-- Phone Number Input -->
          <VeeField
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            :placeholder="selectedCountry.placeholder"
            rules="required|numeric|min:8|max:15"
            name="phone"
            id="phone"
            type="tel"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
        </div>
        <VeeErrorMessage name="phone" class="text-red-600 text-lg" />
      </div>

      <div
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        v-auto-animate
        class="w-full space-y-2"
      >
        <label for="mess" class="text-three4 text-sm font-medium capitalize">{{
          $t("Message")
        }}</label>
        <VeeField
          data-aos="fade-left"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          as="textarea"
          rules="required|alphaSpaces|min:4|max:70"
          name="mess"
          id="mess"
          type="text"
          class="w-full resize-none h-[128px] text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
        />
        <VeeErrorMessage name="mess" class="text-red-600 text-lg" />
      </div>

      <button
        data-aos="fade-up"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        :disabled="isSubmitting"
        class="block w-full bg-three3 shadow-lg hover:shadow-3xl text-white capitalize py-3 px-5 rounded-lg hover:bg-zero3 transition-all duration-300"
        type="submit"
      >
        {{ $t("Send message") }}
      </button>
      <div
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="mx-0 self-start text-six6 font-normal text-lg md:text-xl"
      >
        {{ $t("You can reach us anytime via") }}
        <NuxtLink
          class="inline-block font-medium text-three3 hover:opacity-50 transition-all duration-300"
          external
          aria-label="link"
          :to="`mailto:info@isp.com`"
          target="_balck"
          >info@isp.com</NuxtLink
        >
      </div>
    </VeeForm>
  </LazyPublicWhiteSetion>
</template>

<script setup>
const isDropdownOpen = ref(false);

const selectedCountry = ref({
  code: "+20", // Default to Egypt
  placeholder: "+20 (010) 000-0000",
  name: "Egypt",
  short: "EG",
});

const countries = ref([
  {
    code: "+20",
    placeholder: "+20 (010) 000-0000",
    name: "Egypt",
    short: "EG",
  },
  {
    code: "+966",
    placeholder: "+966 (500) 000-0000",
    name: "Saudi Arabia",
    short: "SA",
  },
  {
    code: "+1",
    placeholder: "+1 (555) 000-0000",
    name: "United States",
    short: "US",
  },
]);

const selectCountry = (country) => {
  selectedCountry.value = country;
  isDropdownOpen.value = false;
};

const handleClickOutside = (event) => {
  if (!event.target.closest(".relative")) {
    isDropdownOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

const submit = (values) => {
  console.log(values);
};
const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};
</script>
