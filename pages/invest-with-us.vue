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
                searchable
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

        <div v-auto-animate class="w-full">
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
            class="flex flex-col md:flex-row mt-2 mb-4 gap-4 flex-wrap w-full"
          >
            <label
              v-for="(option, index) in checkboxOptions"
              :key="index"
              :for="`checkbox${index}`"
              :class="
                selectedValues.includes(option.value)
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="relative md:basis-[calc(100%/2-1rem)] w-full cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="checkboxHH"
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
          </div>
          <VeeErrorMessage name="checkboxHH" class="text-sm text-red-500" />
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

        <div v-auto-animate class="w-full">
          <p class="text-one2 w-full flex text-sm font-medium">
            {{ $t("Investment Timeline") }}
          </p>
          <div
            class="flex flex-col md:flex-row mt-2 mb-4 gap-4 flex-wrap w-full"
          >
            <label
              for="radio"
              :class="
                radioboxValue === 'short'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="relative md:basis-[calc(100%/2-1rem)] w-full cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="radio"
                id="radio"
                type="radio"
                rules="required"
                value="short"
                v-model="radioboxValue"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue === 'short'"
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
                radioboxValue === 'long'
                  ? 'border-three3 bg-three3/10'
                  : 'border-e9 bg-white'
              "
              class="w-full md:basis-[calc(100%/2-1rem)] relative cursor-pointer transition-all duration-300 flex items-center gap-3 md:gap-4 rounded-lg border px-3 py-2 md:p-[12px]"
            >
              <VeeField
                name="radio"
                id="radio2"
                type="radio"
                value="long"
                rules="required"
                v-model="radioboxValue"
                class="w-6 h-6 shadow appearance-none checked:bg-three3 checked:border-three3 outline-none rounded border border-d1"
              />
              <span
                v-if="radioboxValue === 'long'"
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
              rules="required|numeric|min:2|max:15"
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

        <div v-auto-animate class="w-full">
          <p class="text-one2 w-full flex text-sm font-medium">
            {{
              $t("Have you invested in the telecom/healthcare industry before?")
            }}
          </p>
          <div
            class="flex flex-col md:flex-row mt-2 mb-4 gap-4 flex-wrap w-full"
          >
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
          </div>
          <div v-auto-animate class="w-full space-y-2">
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
          </div>
        </div>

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
        </div>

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
import icon from "@/assets/Icon.svg";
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

const cities = ref([]);
const selectedCities = ref();

const Countries = ref([]);
const selectedCountries = ref();

const Degrees = ref([]);
const selectedDegrees = ref();

const Faculties = ref([]);
const selectedFaculties = ref();

const Institutes = ref([]);
const selectedInstitutes = ref();

const Years = ref([]);
const selectedYears = ref();

const toast = useToast();

const Skills = ref();
const SkillsToAdd = ref([]);
const handleSkills = (event) => {
  console.log(Skills.value, event);
  if (SkillsToAdd.value.findIndex((skill) => skill === Skills.value) !== -1) {
    toast.add({
      title: t("Value Already Exists"),
      type: "error",
      icon: "i-icon-park-outline-error",
      color: "red",
    });
    return;
  }
  if (Skills.value.trim() !== "") {
    SkillsToAdd.value.push(Skills.value.trim());
    Skills.value = "";
  }
};

const removeSkills = (skillToRemove) => {
  SkillsToAdd.value = SkillsToAdd.value.filter(
    (skill) => skill !== skillToRemove
  );
};

const Qualifications = ref();
const QualificationsToAdd = ref([]);
const handleQualifications = (event) => {
  console.log(Qualifications.value, event);
  if (
    QualificationsToAdd.value.findIndex(
      (skill) => skill === Qualifications.value
    ) !== -1
  ) {
    toast.add({
      title: $t("Value Already Exists"),
      type: "error",
      icon: "i-icon-park-outline-error",
      color: "red",
    });
    return;
  }
  if (Qualifications.value.trim() !== "") {
    QualificationsToAdd.value.push(Qualifications.value.trim());
    Qualifications.value = "";
  }
};

const removeQualifications = (skillToRemove) => {
  QualificationsToAdd.value = QualificationsToAdd.value.filter(
    (skill) => skill !== skillToRemove
  );
};

const file = ref();
const file3 = ref();
const file4 = ref();
const file5 = ref();
const file6 = ref();
const file7 = ref();

const fileToShow = ref();
const fileToShow3 = ref();
const fileToShow4 = ref();
const fileToShow5 = ref();
const fileToShow6 = ref();
const fileToShow7 = ref();
const fileToShow2 = ref([]);
const file2 = ref([]);
const changeImg = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow.value = file.name;
  }
};
const changeImg3 = (event) => {
  const file = event.target.files[0];
  if (file) {
    console.log(file);
    fileToShow3.value = file3;
  }
};
const changeImg4 = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow4.value = file4;
  }
};
const changeImg5 = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow5.value = file5;
  }
};
const changeImg6 = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow6.value = file6;
  }
};
const changeImg7 = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow7.value = file7;
  }
};

const changeImg2 = (event) => {
  const file = event.target.files;
  const test = event.target.files[0];
  if (test) {
    if (file.length > 5) {
      toast.add({
        title: t("can add up to 5 files"),
        type: "error",
        icon: "i-icon-park-outline-error",
        color: "red",
      });
      return;
    }
    for (let i = 0; i < file.length; i++) {
      fileToShow2.value.push(file[i]);
      console.log(fileToShow2.value);
    }
  }
};

const Suffixes = ref(["Mr", "Mis"]);
const selectedSuffixes = ref();
const selectedPreferreds = ref([]);
const Preferreds = ref([t("In-Person"), t("Virtual")]);
const selectedTypes = ref();
const Types = ref([t("Individual"), t("Corporate"), t("Institutional")]);
const checkboxValue = ref(true);
const checkboxValue2 = ref(true);
const checkboxValue3 = ref(true);
const checkboxValue4 = ref(true);
const radioboxValue = ref(null);
const radioboxValue3 = ref(null);
const selectedMethods = ref();
const Methods = ref([t("Email"), t("Phone")]);

const checkboxOptions = ref([
  { label: "Medical Devices", value: "medical_devices" },
  { label: "Biotechnology", value: "biotechnology" },
  { label: "Pharmaceuticals", value: "pharmaceuticals" },
  { label: "Healthcare IT", value: "healthcare_it" },
]);
const selectedValues = ref(checkboxOptions.value.map(() => false));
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
