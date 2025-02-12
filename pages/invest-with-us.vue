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
            {{ $t("pp77") }}
          </p>
          <p class="font-[500] text-white text-3xl md:text-5xl tracking-[-1%]">
            {{ $t("invest with us") }}
          </p>
        </div>
      </div>
    </div>
    <LazyPublicGarySetion>
      <p
        data-aos="fade-up"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="text-center text-2xl font-semibold text-one0 tracking-[-2%] md:text-4xl"
      >
        {{ $t("invest with us") }}
      </p>
      <p
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="text-center text-lg font-normal mx-auto max-w-[936px] mt-4 mb-6 md:mb-8 text-six6 md:text-xl"
      >
        {{ $t("investDes") }}
      </p>
      <VeeForm
        @submit="submit"
        v-auto-animate
        v-slot="{ isSubmitting }"
        class="flex flex-col items-center mx-auto my-8 justify-center w-full gap-4 lg:gap-6 lg:max-w-[730px]"
      >
        <p
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          class="text-seven2 flex w-full font-medium text-lg"
        >
          {{ $t("Investor Information") }}:
        </p>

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

          <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="name"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Full name") }}</label
            >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Full name')"
              rules="required|alphaSpaces|min:4|max:50"
              name="name"
              id="name"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="name" class="text-red-500 text-sm" />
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
              rules="required|numeric|min:8|max:15"
              name="phone"
              id="phone"
              type="tel"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
          </div>
          <VeeErrorMessage name="phone" class="text-red-500 text-sm" />
        </div>

        <div v-auto-animate class="w-full space-y-2">
          <label
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="Company"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Company") }}
            <span class="font-normal text-sm italic"
              >({{ $t("optional") }})</span
            ></label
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
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
          <VeeErrorMessage name="Company" class="text-red-500 text-sm" />
        </div>

        <p
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          class="text-seven2 flex w-full font-medium text-lg"
        >
          {{ $t("Investment Interests") }}:
        </p>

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
            for="Type"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Type of Investor") }}</label
          >
          <VeeField rules="required" id="Type" v-slot="{ field }" name="Type">
            <USelectMenu
              v-bind="field"
              class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
              searchable
              :placeholder="$t('Type of Investor')"
              :popper="{ placement: 'bottom' }"
              size="xl"
              :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
              v-model="selectedTypes"
              :options="Types"
            />
          </VeeField>
          <VeeErrorMessage name="Type" class="text-red-500 text-sm" />
        </div>

        <div v-auto-animate class="w-full my-4">
          <p
            data-aos="fade-down"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            class="text-one2 w-full flex text-sm font-medium"
          >
            {{ $t("Areas of Interest") }}
          </p>
          <div
            class="flex flex-col md:flex-row mt-2 gap-4 xl:gap-8 flex-wrap w-full"
          >
            <template v-for="(option, index) in checkboxOptions" :key="index">
              <label
                :for="`checkbox${index}`"
                :class="
                  selectedValues.includes(option.value)
                    ? 'border-three3 bg-three3/10'
                    : 'border-e9 bg-white'
                "
                class="relative md:basis-[calc(100%/2-0.5rem)] xl:basis-[calc(100%/2-1rem)] w-full cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
              >
                <VeeField
                  name="checkboxTest"
                  :id="`checkbox${index}`"
                  type="checkbox"
                  rules="required"
                  :value="option.value"
                  v-model="selectedValues"
                  class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
                />
                <span
                  v-if="selectedValues.includes(option.value)"
                  class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
                >
                  <Icon name="icon-park-solid:correct" size="1rem" />
                </span>
                <p class="font-normal text-sm text-one2">
                  {{ $t(option.label) }}
                </p>
              </label>
            </template>
          </div>
          <VeeErrorMessage name="checkboxTest" class="text-sm text-red-500" />
          <!-- <div class="flex flex-col md:flex-row my-4 gap-4 flex-wrap w-full">
          <label
            for="checkbox"
            :class="
              !checkboxValue
                ? 'border-three3 bg-three3/10'
                : 'border-e9 bg-white'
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
              {{ $t("Medical Devices") }}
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
              {{ $t("Biotechnology") }}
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
              {{ $t("Pharmaceuticals") }}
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
              {{ $t("Healthcare IT") }}
            </p>
          </label>
        </div> -->
        </div>

        <div v-auto-animate class="w-full mb-4">
          <p class="text-one2 w-full flex text-sm font-medium">
            {{ $t("Investment Timeline") }}
          </p>
          <div
            class="flex flex-col md:flex-row mt-2 gap-4 xl:gap-8 flex-wrap w-full"
          >
            <label
              for="radio"
              :class="
                radioboxValue === 'short-term'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="relative md:basis-[calc(100%/2-0.5rem)] xl:basis-[calc(100%/2-1rem)] w-full cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="radio"
                id="radio"
                type="radio"
                rules="required"
                value="short-term"
                v-model="radioboxValue"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue === 'short-term'"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>

              <p class="font-noraml text-sm text-one2">
                {{ $t("Short-Term") }}
              </p>
            </label>
            <label
              for="radio2"
              :class="
                radioboxValue === 'long-term'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="w-full md:basis-[calc(100%/2-0.5rem)] xl:basis-[calc(100%/2-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="radio"
                id="radio2"
                type="radio"
                value="long-term"
                rules="required"
                v-model="radioboxValue"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue === 'long-term'"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>

              <p class="font-noraml text-sm text-one2">
                {{ $t("Long-Term") }}
              </p>
            </label>
          </div>
          <VeeErrorMessage name="radio" class="text-red-500 text-sm" />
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
              for="Amount"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Preferred Investment Amount") }}</label
            >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Preferred Investment Amount')"
              rules="required|numeric|min:2|max:15"
              name="Amount"
              id="Amount"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="Amount" class="text-red-500 text-sm" />
          </div>

          <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Currency"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Currency") }}</label
            >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Currency')"
              rules="required|alphaSpaces|min:2|max:15"
              name="Currency"
              id="Currency"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="Currency" class="text-red-500 text-sm" />
          </div>
        </div>

        <p class="text-seven2 flex w-full mt-6 font-medium text-lg">
          {{ $t("Business Alignment") }}:
        </p>

        <div v-auto-animate class="w-full space-y-2">
          <label
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="Healthcare"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("What attracts you to investing in Healthcare ?") }}</label
          >
          <VeeField
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            :placeholder="$t('What attracts you to investing in Healthcare ?')"
            rules="required|alphaSpaces|min:4|max:70"
            name="Healthcare"
            id="Healthcare"
            type="text"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
          <VeeErrorMessage name="Healthcare" class="text-red-500 text-sm" />
        </div>

        <div v-auto-animate class="w-full my-4">
          <p class="text-one2 w-full flex text-sm font-medium">
            {{
              $t("Have you invested in the telecom/healthcare industry before?")
            }}
          </p>
          <div class="flex flex-col md:flex-row mt-2 gap-4 flex-wrap w-full">
            <label
              for="radio3"
              :class="
                radioboxValue3 === 'yes'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="relative md:basis-[calc(100%/6-1rem)] w-1/2 cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="radio5"
                id="radio3"
                type="radio"
                rules="required"
                v-model="radioboxValue3"
                value="yes"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue3 === 'yes'"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>

              <p class="font-noraml text-sm text-one2">
                {{ $t("Yes") }}
              </p>
            </label>
            <label
              for="radio4"
              :class="
                radioboxValue3 === 'no'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="w-1/2 md:basis-[calc(100%/6-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="radio5"
                rules="required"
                id="radio4"
                type="radio"
                value="no"
                v-model="radioboxValue3"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue3 === 'no'"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>

              <p class="font-noraml text-sm text-one2">
                {{ $t("No") }}
              </p>
            </label>
          </div>
          <VeeErrorMessage name="radio5" class="text-red-500" />
        </div>

        <div class="text-seven2 mt-4 mb-2 flex w-full font-medium text-lg">
          {{ $t("Meeting Preferences") }}:
        </div>

        <div v-auto-animate class="w-full mb-4">
          <p class="text-one2 w-full flex text-sm font-medium">
            {{ $t("Preferred Meeting Format") }}
          </p>
          <div
            class="flex flex-col md:flex-row mt-2 gap-4 xl:gap-8 flex-wrap w-full"
          >
            <label
              for="Virtual"
              :class="
                radioboxValue99 === 'virtual'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="relative md:basis-[calc(100%/2-0.5rem)] xl:basis-[calc(100%/2-1rem)] w-full cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="Meeting"
                id="Virtual"
                type="radio"
                rules="required"
                v-model="radioboxValue99"
                value="virtual"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue99 === 'virtual'"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>

              <p class="font-noraml text-sm text-one2">
                {{ $t("Virtual") }}
              </p>
            </label>
            <label
              for="In-Person"
              :class="
                radioboxValue99 === 'in-person'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="w-full md:basis-[calc(100%/2-0.5rem)] xl:basis-[calc(100%/2-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="Meeting"
                rules="required"
                id="In-Person"
                type="radio"
                value="in-person"
                v-model="radioboxValue99"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue99 === 'in-person'"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>

              <p class="font-noraml text-sm text-one2">
                {{ $t("In-Person") }}
              </p>
            </label>
          </div>
          <VeeErrorMessage name="Meeting" class="text-red-500" />
        </div>

        <!-- <div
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
            for="Preferred"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Preferred Meeting Format") }}</label
          >
          <VeeField
            rules="required"
            id="Preferred"
            v-slot="{ field }"
            name="Preferred"
          >
            <USelectMenu
              v-bind="field"
              class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
              searchable
              :placeholder="$t('Preferred Meeting Format')"
              :popper="{ placement: 'bottom' }"
              size="xl"
              :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
              v-model="selectedPreferreds"
              :options="Preferreds"
            />
          </VeeField>
          <VeeErrorMessage name="Preferred" class="text-red-500 text-sm" />
        </div> -->

        <div
          class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
        >
          <!-- <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Available"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Available Dates and Times") }}</label
            >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Available Dates and Times')"
              rules="required|alphaNum|min:4|max:50"
              name="Available"
              id="Available"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="Available" class="text-red-500 text-sm" />
          </div> -->

          <div v-auto-animate class="relative z-20 w-full space-y-2">
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="selectedDate"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Available Dates and Times") }}</label
            >
            <PublicDatePickerContanierV2 @newDate="selectedDate" />

            <VeeField
              id="selectedDate"
              name="selectedDate"
              rules="required"
              v-model="selectedDateVal2"
              class="hidden"
            />
            <VeeErrorMessage
              name="selectedDate"
              class="text-red-500 font-medium text-sm"
            />
          </div>

          <!-- <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Available"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Time Zone") }}</label
            >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Time Zone')"
              rules="required|alphaNum|min:4|max:50"
              name="Available"
              id="Available"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="Available" class="text-red-500 text-sm" />
          </div> -->
          <div
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            v-auto-animate
            class="w-full relative z-10 space-y-2"
          >
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Zone"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Time Zone") }}</label
            >
            <VeeField rules="required" id="Zone" v-slot="{ field }" name="Zone">
              <USelectMenu
                v-bind="field"
                searchable
                class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
                :placeholder="$t('Time Zone')"
                :popper="{ placement: 'bottom', scroll: false }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedTimes"
                :options="josnDataV2"
              />
            </VeeField>
            <VeeErrorMessage name="Zone" class="text-red-500 text-sm" />
          </div>
        </div>

        <div v-auto-animate class="w-full mb-4">
          <p class="text-one2 w-full flex text-sm font-medium">
            {{ $t("Preferred Contact Method") }}
          </p>
          <div
            class="flex flex-col md:flex-row mt-2 gap-4 xl:gap-8 flex-wrap w-full"
          >
            <label
              for="Phone"
              :class="
                radioboxValue88 === 'phone'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="relative md:basis-[calc(100%/2-0.5rem)] xl:basis-[calc(100%/2-1rem)] w-full cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="PreferredContactMethod"
                id="Phone"
                type="radio"
                rules="required"
                v-model="radioboxValue88"
                value="phone"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue88 === 'phone'"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>

              <p class="font-noraml text-sm text-one2">
                {{ $t("Phone") }}
              </p>
            </label>
            <label
              for="Email2"
              :class="
                radioboxValue88 === 'email'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="w-full md:basis-[calc(100%/2-0.5rem)] xl:basis-[calc(100%/2-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="PreferredContactMethod"
                rules="required"
                id="Email2"
                type="radio"
                value="email"
                v-model="radioboxValue88"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue88 === 'email'"
                class="z-10 left-4 absolute text-white grid place-items-center place-content-center text-lg font-bold transition-all duration-200"
              >
                <Icon name="icon-park-solid:correct" size="1rem" />
              </span>

              <p class="font-noraml text-sm text-one2">
                {{ $t("Email") }}
              </p>
            </label>
          </div>
          <VeeErrorMessage name="PreferredContactMethod" class="text-red-500" />
        </div>

        <!-- <div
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
            for="Method"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Preferred Contact Method") }}</label
          >
          <VeeField
            rules="required"
            id="Method"
            v-slot="{ field }"
            name="Method"
          >
            <USelectMenu
              v-bind="field"
              class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
              searchable
              :placeholder="$t('Preferred Contact Method')"
              :popper="{ placement: 'bottom' }"
              size="xl"
              :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
              v-model="selectedMethods"
              :options="Methods"
            />
          </VeeField>
          <VeeErrorMessage name="Method" class="text-red-500 text-sm" />
        </div> -->

        <button
          data-aos="fade-up"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          :disabled="isSubmitting"
          class="block w-full bg-three3 shadow-lg hover:shadow-3xl text-white capitalize py-3 px-5 rounded-lg hover:bg-zero3 transition-all duration-500"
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
          {{
            $t(
              "All submissions are confidential. Our investment team will review your inquiry and contact you for further discussion."
            )
          }}
        </div>
      </VeeForm>
    </LazyPublicGarySetion>
  </section>
</template>

<script setup>
import VLazyImage from "v-lazy-image";
import { format } from "date-fns";
const formatForDisplay = (date) => format(date, "dd,MM,yyyy"); // Display format
const formatForBackend = (date) => format(date, "yyyy-MM-dd"); // Backend format
// import icon from "@/assets/Icon.svg";
import jsonData from "@/assets/countries_with_timeZones.json";

const josnDataV2 = ref(jsonData.map((i) => i.WindowsTimeZones[0].Name));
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

const submit = async (values, { resetForm }) => {
  console.log(values);
  /*
  Amount: "5000"
Company: "company"
Currency: "545"
Email: "mail@mail.com"
Healthcare: "asdfasdfasdfasd"
Preferred Contact Method: "Phone"
Preferred Meeting Format: "Virtual"
Suffix: "Mr"
Zone: "(UTC+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague"
Type: "Individual"
checkboxTest: ['medical_devices']
name: "mahmoud fthythfghfghfg"
phone: "01111725505"
radio: "long"
radio5: "yes"
selectedDate: Sat Feb 08 2025 15:56:42 GMT+0200 (Eastern European Standard Time) {}
  */
  try {
    loading.value = true;

    const formData = {
      suffix: values.Suffix,
      fullname: values.name,
      email: values.Email,
      phone: values.phone,
      company: values.Company,
      type: values.Type,
      area: values.checkboxTest,
      timeline: values.radio,
      currency: values.Currency,
      attract_quastion: values.Healthcare,
      invested_before: values.radio5,
      meeting_format: values.Meeting,
      available: selectedDateVal.value.backend,
      timezone: values.Zone,
      contact_method: values.PreferredContactMethod,
      amount: values.Amount,
    };

    // Make the POST request with FormData
    const response = await $fetch(`${url}/invests`, {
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
    await navigateTo(localePath("/"));
  } catch (error) {
    console.log(error.message);
    handleBackendErrors(error.data);
  }
};
const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};
const localePath = useLocalePath();
const { t, locale } = useI18n();
useSeoMeta({
  title: t("seoMega.invest.title"), // Dynamically set based on language
  description: t("seoMega.invest.description"), // Dynamically set based on language
  ogTitle: t("seoMega.invest.title"),
  ogDescription: t("seoMega.invest.description"),
  ogUrl: `https://medical-lake-pi.vercel.app/${locale.value}/invest-with-us`,
  ogImage: "https://medical-lake-pi.vercel.app/logo.webp",
  ogImageAlt: t("altText.logo"),
  ogSiteName: t("seoMega.invest.title"),
  ogType: "website",
  ogImageType: "image/webp",
  ogImageUrl: "https://medical-lake-pi.vercel.app/logo.webp",
  ogLocale: locale.value,
  ogLocaleAlternate: locale.value === "en" ? "ar" : "en", // Alternate language
  twitterTitle: t("seoMega.invest.title"),
  twitterDescription: t("seoMega.invest.description"),
  twitterImage: "https://medical-lake-pi.vercel.app/logo.webp",
  twitterCard: "summary",
  fbAppId: "123456789",
});

const Suffixes = ref(["Mr", "Mis"]);
const selectedSuffixes = ref();

const selectedTypes = ref();
const Types = ref([t("Individual"), t("Corporate"), t("Institutional")]);

const radioboxValue = ref(null);
const radioboxValue3 = ref(null);

const checkboxOptions = ref([
  { label: "Medical Devices", value: "medical_devices" },
  { label: "Biotechnology", value: "biotechnology" },
  { label: "Pharmaceuticals", value: "pharmaceuticals" },
  { label: "Healthcare IT", value: "healthcare_it" },
]);
const selectedValues = ref([]);

const radioboxValue99 = ref();
const radioboxValue88 = ref();
const selectedTimes = ref();

const selectedDateVal = ref(null);
const selectedDateVal2 = ref(null);

const selectedDate = (val) => {
  const date = new Date(val);
  selectedDateVal2.value = date;

  // Update the selected date for display and backend
  selectedDateVal.value = {
    display: formatForDisplay(date), // "dd,MM,yyyy"
    backend: formatForBackend(date), // "dd-MM-yyyy"
  };
};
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
const config = useRuntimeConfig();
const url = config.public.ConstUrl;
const loading = ref(false);
const toast = useToast();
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
