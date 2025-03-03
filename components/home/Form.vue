<template>
  <LazyPublicWhiteSetion>
    <h2
      data-aos="fade-up"
      data-aos-duration="300"
      data-aos-easing="ease-out-cubic"
      data-aos-delay="200"
      class="text-one0 text-xl font-semibold tracking-[-2%] text-center md:text-3xl"
    >
      {{ $t("Get in touch") }}
    </h2>
    <p
      data-aos="fade-down"
      data-aos-duration="300"
      data-aos-easing="ease-out-cubic"
      data-aos-delay="200"
      class="text-six6 max-w-[946px] mx-auto text-sm font-[400] tracking-[-2%] text-center md:text-xl my-4"
    >
      {{ $t("Our friendly team would love to hear from you") }}
    </p>

    <div class="lg:max-w-[946px] mx-auto">
      <div
        class="flex md:flex-row flex-col gap-4 lg:gap-8 items-stretch justify-center"
      >
        <div
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          class="md:basis-[calc(100%/3-1rem)] rounded-2xl p-6 bg-three3/[8%]"
        >
          <div
            class="bg-zero3 rounded-[10px] w-12 h-12 grid place-items-center place-content-center text-white"
          >
            <Icon
              size="2rem"
              name="material-symbols-light:mail-outline-sharp"
            />
          </div>
          <div class="pt-8 md:pt-16">
            <h3 class="text-zero03 capitalize font-semibold text-xl">
              {{ $t("footer.contactUs") }}
            </h3>
            <p class="text-five5 text-base font-normal pt-2 pb-8">
              {{ $t("You can reach us anytime via") }}
            </p>
            <NuxtLink
              external
              v-if="data"
              aria-label="link"
              :to="`mailto:${data.data.email}`"
              class="underline text-three3 font-semibold"
              >{{ data.data.email }}</NuxtLink
            >
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          class="md:basis-[calc(100%/3-1rem)] rounded-2xl p-6 bg-three3/[8%]"
        >
          <div
            class="bg-zero3 rounded-[10px] w-12 h-12 grid place-items-center place-content-center text-white"
          >
            <Icon
              size="2rem"
              name="material-symbols:location-on-outline-rounded"
            />
          </div>
          <div class="mt-8 md:mt-16 h-full">
            <h3 class="text-zero03 capitalize font-semibold text-xl">
              {{ $t("Visit us") }}
            </h3>
            <p class="text-five5 text-base font-normal pt-2 pb-8">
              {{ $t("See you at our location!") }}
            </p>
            <div v-if="data" class="underline text-three3 font-semibold">
              {{ data.data.address }}
            </div>
          </div>
        </div>
        <div
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          class="md:basis-[calc(100%/3-1rem)] rounded-2xl p-6 bg-three3/[8%]"
        >
          <div
            class="bg-zero3 rounded-[10px] w-12 h-12 grid place-items-center place-content-center text-white"
          >
            <Icon size="2rem" name="material-symbols:call" />
          </div>
          <div class="mt-8 md:mt-16">
            <h3 class="text-zero03 capitalize font-semibold text-xl">
              {{ $t("Call us") }}
            </h3>
            <p class="text-five5 text-base font-normal pt-2 pb-8">
              {{ $t("Sun-Thr from 9am to 5pm For Customer Support.") }}
            </p>
            <NuxtLink
              external
              aria-label="link"
              :to="`tel:${data.data.phone_sa}`"
              v-if="data"
              class="underline text-three3 font-semibold flex items-end"
            >
              {{ data.data.phone_sa }}</NuxtLink
            >
          </div>
        </div>
      </div>
    </div>
    <VeeForm
      @submit="submit"
      v-slot="{ isSubmitting }"
      class="flex flex-col items-center mx-auto my-8 justify-center w-full gap-4 lg:gap-6 lg:max-w-[730px]"
    >
      <div
        class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
      >
        <div
          data-aos="fade-right"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          v-auto-animate
          class="w-full relative z-50 space-y-2"
        >
          <label
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="Suffix"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Suffix") }}</label
          >
          <VeeField
            rules="required"
            id="Suffix"
            v-slot="{ field }"
            name="Suffix"
          >
            <USelectMenu
              v-bind="field"
              class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
              :placeholder="$t('Mr')"
              :popper="{ placement: 'bottom' }"
              size="xl"
              :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
              v-model="selectedSuffixes"
              :options="Suffixes"
            />
          </VeeField>
          <VeeErrorMessage name="Suffix" class="text-red-500 text-sm" />
        </div>

        <div v-auto-animate class="w-full z-0 relative space-y-2">
          <label
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="Position"
            class="text-three4 z-0 relative text-sm font-medium capitalize"
            >{{ $t("Position") }}</label
          >
          <VeeField
            data-aos="fade-down"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            :placeholder="$t('Position')"
            rules="alphaSpaces|min:4|max:50"
            name="Position"
            id="Position"
            type="text"
            class="w-full text-six6 z-0 relative font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
          <VeeErrorMessage name="Position" class="text-red-500 text-sm" />
        </div>
      </div>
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
          <VeeErrorMessage name="name" class="text-red-500 text-sm" />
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
          <VeeErrorMessage name="last" class="text-red-500 text-sm" />
        </div>
      </div>
      <div v-auto-animate class="w-full z-0 relative space-y-2">
        <label
          data-aos="fade-up"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          for="Company"
          class="text-three4 z-0 relative text-sm font-medium capitalize"
          >{{ $t("Company") }}</label
        >
        <VeeField
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          :placeholder="$t('Company')"
          rules="alphaSpaces|min:4|max:50"
          name="Company"
          id="Company"
          type="text"
          class="w-full text-six6 z-0 relative font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
        />
        <VeeErrorMessage name="Company" class="text-red-500 text-sm" />
      </div>

      <div v-auto-animate class="w-full relative z-0 space-y-2">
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
        <VeeErrorMessage name="Email" class="text-red-500 text-sm" />
      </div>

      <!-- Phone Number Input with Country Code Dropdown -->
      <div v-auto-animate class="w-full relative z-50 space-y-2">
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
              class="absolute z-[9999] mt-1 w-full bg-white border border-d0 shadow-form rounded-lg"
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
            rules="required|min:8|max:15"
            name="phone"
            v-model="selectedCountry.code"
            id="phone"
            type="tel"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
        </div>
        <VeeErrorMessage name="phone" class="text-red-500 text-sm" />
      </div>

      <p class="text-one2 w-full -mb-6 flex text-sm font-medium">
        {{ $t("Are you interested in") }}
      </p>
      <!-- <div class="flex flex-col md:flex-row my-4 gap-4 flex-wrap w-full">
        <label
          for="checkbox"
          :class="
            !checkboxValue ? 'border-three3 bg-three3/10' : 'border-e9 bg-white'
          "
          class="relative md:basis-[calc(100%/2-1rem)] w-full cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
        >
          <VeeField
            name="checkbox"
            id="checkbox"
            type="checkbox"
            v-model="checkboxValue"
            class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
          />
          <span
            v-if="!checkboxValue"
            class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
          >
            <Icon name="icon-park-solid:correct" size="1rem" />
          </span>

          <p class="font-noraml text-sm text-one2">
            {{ $t("Pharmaceuticals") }}
          </p>
        </label>
        <label
          for="checkbox2"
          :class="
            !checkboxValue2
              ? 'border-three3 bg-three3/10'
              : 'border-e9 bg-white'
          "
          class="w-full md:basis-[calc(100%/2-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
        >
          <VeeField
            name="checkbox2"
            id="checkbox2"
            type="checkbox"
            v-model="checkboxValue2"
            class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
          />
          <span
            v-if="!checkboxValue2"
            class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
          >
            <Icon name="icon-park-solid:correct" size="1rem" />
          </span>

          <p class="font-noraml text-sm text-one2">
            {{ $t("Dental Line") }}
          </p>
        </label>
        <label
          for="checkbox3"
          :class="
            !checkboxValue3
              ? 'border-three3 bg-three3/10'
              : 'border-e9 bg-white'
          "
          class="w-full md:basis-[calc(100%/2-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
        >
          <VeeField
            name="checkbox3"
            id="checkbox3"
            type="checkbox"
            v-model="checkboxValue3"
            class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
          />
          <span
            v-if="!checkboxValue3"
            class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
          >
            <Icon name="icon-park-solid:correct" size="1rem" />
          </span>

          <p class="font-noraml text-sm text-one2">
            {{ $t("Supplements") }}
          </p>
        </label>
        <label
          for="checkbox4"
          :class="
            !checkboxValue4
              ? 'border-three3 bg-three3/10'
              : 'border-e9 bg-white'
          "
          class="w-full md:basis-[calc(100%/2-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
        >
          <VeeField
            name="checkbox4"
            id="checkbox4"
            type="checkbox"
            v-model="checkboxValue4"
            class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
          />
          <span
            v-if="!checkboxValue4"
            class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
          >
            <Icon name="icon-park-solid:correct" size="1rem" />
          </span>

          <p class="font-noraml text-sm text-one2">
            {{ $t("Medical Devices") }}
          </p>
        </label>
      </div> -->
      <div v-auto-animate class="w-full">
        <div class="flex flex-col md:flex-row my-4 gap-4 flex-wrap w-full">
          <template v-for="(item, index) in options" :key="index">
            <label
              :for="`checkbox${index}`"
              :class="
                checkes.includes(item.label)
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="w-full md:basis-[calc(100%/2-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="checkboxTest"
                rules="required"
                :id="`checkbox${index}`"
                type="checkbox"
                :value="item.label"
                v-model="checkes"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="checkes.includes(item.label)"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>
              <p class="font-normal text-sm text-one2">
                {{ $t(item.label) }}
              </p>
            </label>
          </template>
        </div>
        <VeeErrorMessage name="checkboxTest" class="text-sm text-red-500" />
      </div>
      <div
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        v-auto-animate
        class="w-full space-y-2 relative z-0"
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
          rules="alphaSpaces|min:4|max:70"
          name="mess"
          id="mess"
          type="text"
          class="w-full resize-none h-[128px] text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
        />
        <VeeErrorMessage name="mess" class="text-red-500 text-sm" />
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
      <!-- <div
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
          :to="`mailto:info@idealstores.com.sa`"
          target="_balck"
          >info@idealstores.com.sa</NuxtLink
        >
      </div>
      <div
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="mx-0 self-start text-six6 font-normal text-lg md:text-xl"
      >
        {{ $t("For Customer Support") }}:
        <NuxtLink
          class="inline-block font-normal text-xl text-three3 hover:opacity-50 transition-all duration-300"
          external
          aria-label="link"
          :to="`tel:+966563347296`"
          target="_balck"
          >+966 56 334 7296</NuxtLink
        >
      </div> -->
    </VeeForm>
  </LazyPublicWhiteSetion>
</template>

<script setup>
const isDropdownOpen = ref(false);

const options = ref([
  { label: "Pharmaceuticals" },
  { label: "Dental Line" },
  { label: "Supplements" },
  { label: "Medical Devices" },
  { label: "Medical consumables Service" },
]);
const checkes = ref([]);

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

const loading = ref(false);
const submit = async (values, { resetForm }) => {
  /**/

  // Company: "company"
  // Email: "mail@mail.com"
  // Position: "mahmoud test"
  // Suffix: "Mr"
  // checkboxTest: ['Pharmaceuticals']
  // last: "last"
  // mess: "kluyhkjhlkjhkjlhkljjhjklhjk"
  // name: "mahmoud testing"
  // phone:"01111725505"

  console.log(values, `${url}/contact-us`);
  try {
    loading.value = true;

    const formData = {
      suffix: values.Suffix,
      position: values.Position,
      interests: values.checkboxTest,
      last_name: values.last,
      first_name: values.name,
      message: values.mess,
      email: values.Email,
      company: values.Company,
      phone: values.phone,
    };

    // Make the POST request with FormData
    const response = await $fetch(`${url}/contact-us`, {
      method: "POST",
      body: formData,
      headers: {
        "Content-Type": "Application/json",
      },
    });

    toast.add({
      title: response.message,
      type: "success",
      icon: "i-heroicons-check-badge",
      color: "green",
    });
    resetForm();
  } catch (error) {
    console.log(error.message);
    handleBackendErrors(error.data);
  }
};
const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const Suffixes = ref(["Mr", "Mis"]);
const selectedSuffixes = ref();

// const checkboxValue = ref(true);
// const checkboxValue2 = ref(true);
// const checkboxValue3 = ref(true);
// const checkboxValue4 = ref(true);

const handleBackendErrors = (response) => {
  if (response?.errors) {
    let isFormFieldError = false;

    Object.entries(response.errors).forEach(([field, messages]) => {
      messages.forEach((message) => {
        toast.add({
          title: message,
          type: "error",
          icon: "i-icon-park-outline-error",
          color: "red",
        });
      });

      // Check if the error field matches the form fields
      if (
        ["username", "email", "password", "password_confirmation"].includes(
          field
        )
      ) {
        isFormFieldError = true;
      }
    });

    // If there are form field errors, reset the form state
    if (isFormFieldError) {
      secondShow.value = false;
      one.value = true;
      second.value = false;
    }
  } else if (response?.message) {
    // Generic message
    toast.add({
      title: response.message,
      type: "error",
      icon: "i-icon-park-outline-error",
      color: "red",
    });
  } else {
    // Unknown error structure
    toast.add({
      title: "An unknown error occurred. Please try again.",
      type: "error",
      icon: "i-icon-park-outline-error",
      color: "red",
    });
  }
};
const toast = useToast();

const config = useRuntimeConfig();
const url = config.public.ConstUrl;
const nuxtApp = useNuxtApp();
const { data } = await useLazyFetch(`${url}/settings`, {
  getCachedData: (key) => {
    return nuxtApp.payload.data[key] || nuxtApp.static.data[key];
  },
});
</script>
