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
            {{ $t("pp5") }}
          </p>
          <p class="font-[500] text-white text-3xl md:text-5xl tracking-[-1%]">
            {{ $t("careers") }}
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
        {{ $t("Become Part of our Family") }}
      </p>
      <p
        data-aos="fade-down"
        data-aos-duration="300"
        data-aos-easing="ease-out-cubic"
        data-aos-delay="200"
        class="text-center text-lg font-normal mx-auto max-w-[936px] mt-4 mb-6 md:mb-8 text-six6 md:text-xl"
      >
        {{ $t("careerDes") }}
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
          {{ $t("Personal Information") }}:
        </p>

        <div
          class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
        >
          <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="name"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("First name") }}</label
            >
            <VeeField
              data-aos="fade-up"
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
              for="country"
              class="text-three4 text-sm relative z-50 font-medium capitalize"
              >{{ $t("Country of Residence") }}</label
            >
            <VeeField
              rules="required"
              id="country"
              v-slot="{ field }"
              name="country"
            >
              <USelectMenu
                v-bind="field"
                class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
                searchable
                :placeholder="$t('select country')"
                :popper="{
                  placement: 'bottom-start',
                  scroll: false,
                }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedCountries"
                :options="Countries"
                option-attribute="label"
              />
            </VeeField>

            <VeeErrorMessage name="country" class="text-red-500 text-sm" />
          </div>
          <div
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            v-auto-animate
            class="w-full relative z-40 space-y-2"
          >
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="city"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("city") }}</label
            >
            <VeeField rules="required" id="city" v-slot="{ field }" name="city">
              <USelectMenu
                v-bind="field"
                class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
                searchable
                :placeholder="$t('select city')"
                :popper="{
                  placement: 'bottom',
                  scroll: false,
                }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedCities"
                :options="cities"
              />
            </VeeField>

            <VeeErrorMessage name="city" class="text-red-500 text-sm" />
          </div>
        </div>

        <p class="text-seven2 flex w-full mt-6 font-medium text-lg">
          {{ $t("Educational Background") }}:
        </p>

        <div
          class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
        >
          <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Degree"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Degree") }}</label
            >
            <VeeField
              data-aos="fade-down"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Degree')"
              rules="required|alphaSpaces|min:4|max:50"
              name="Degree"
              id="Degree"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="Degree" class="text-red-500 text-sm" />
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
              for="Years"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Graduation year") }}</label
            >
            <VeeField
              rules="required"
              id="Years"
              v-slot="{ field }"
              name="Years"
            >
              <USelectMenu
                v-bind="field"
                class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
                searchable
                :placeholder="$t('select year')"
                :popper="{ placement: 'bottom', scroll: false }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedYears"
                :options="Years"
              />
            </VeeField>

            <VeeErrorMessage name="Years" class="text-red-500 text-sm" />
          </div>
        </div>

        <div v-auto-animate class="w-full space-y-2">
          <label
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="University"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("University") }}</label
          >
          <VeeField
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            :placeholder="$t('University')"
            rules="required|alphaSpaces|min:4|max:70"
            name="University"
            id="University"
            type="text"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
          <VeeErrorMessage name="University" class="text-red-500 text-sm" />
        </div>

        <p class="text-seven2 flex w-full font-medium text-lg">
          {{ $t("Professional Experience") }}:
        </p>

        <div
          class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
        >
          <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="job"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Most Recent Job Title") }}</label
            >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Most Recent Job Title')"
              rules="required|alphaSpaces|min:4|max:50"
              name="job"
              id="job"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="job" class="text-red-500 text-sm" />
          </div>
          <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Company"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Company") }}</label
            >
            <VeeField
              data-aos="fade-down"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Company')"
              rules="required|alphaSpaces|min:4|max:50"
              name="Company"
              id="Company"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="Company" class="text-red-500 text-sm" />
          </div>
        </div>
        <div v-auto-animate class="w-full space-y-2">
          <label
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="Department"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Department") }}</label
          >
          <VeeField
            data-aos="fade-down"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            :placeholder="$t('Department')"
            rules="required|alphaSpaces|min:4|max:50"
            name="Department"
            id="Department"
            type="text"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
          <VeeErrorMessage name="Department" class="text-red-500 text-sm" />
        </div>

        <div
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="200"
          v-auto-animate
          class="w-full space-y-2"
        >
          <label
            for="mess"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Description of Responsibilities") }}</label
          >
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
          <VeeErrorMessage name="mess" class="text-red-500 text-sm" />
        </div>

        <div class="text-seven2 flex items-center w-full font-medium text-lg">
          {{ $t("Skills & Qualifications") }}:
          <span class="font-normal text-base italic"
            >({{ $t("optional") }})</span
          >
        </div>

        <div v-auto-animate class="w-full space-y-2">
          <label
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="Skills"
            class="text-three4 text-sm flex items-center font-medium capitalize"
            >{{ $t("Skills") }}
            <span class="font-normal text-sm italic"
              >({{ $t("optional") }})</span
            ></label
          >
          <div
            class="w-full relative bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Write a skill then click add')"
              v-model="Skills"
              rules="alphaSpaces|min:4|max:50"
              name="Skills"
              id="Skills"
              type="text"
              class="w-full text-six6 bg-transparent font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none"
            />
            <button
              title="add"
              @click.prevent="handleSkills"
              :class="locale === 'en' ? 'right-2' : 'left-2'"
              class="bg-three3 border border-three3 font-semibold text-sm transition-all duration-300 text-white w-8 h-8 grid place-items-center place-centent-center rounded-lg shadow-btnShadow absolute top-1/2 -translate-y-1/2 hover:bg-zero3 hover:border-zero3"
              type="button"
            >
              <Icon name="material-symbols:add" />
            </button>
          </div>
          <div v-if="SkillsToAdd" class="flex gap-2 flex-warp items-center">
            <div
              v-for="skill in SkillsToAdd"
              :key="skill"
              class="bg-three3/10 text-three3 rounded-2xl px-4 py-2 flex item-center gap-2"
            >
              <p>{{ skill }}</p>
              <p @click="removeSkills(skill)" class="text-a8 cursor-pointer">
                x
              </p>
            </div>
          </div>
        </div>

        <div v-auto-animate class="w-full space-y-2">
          <label
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            for="Qualifications"
            class="text-three4 text-sm flex items-center font-medium capitalize"
            >{{ $t("Qualifications") }}
            <span class="font-normal text-sm italic"
              >({{ $t("optional") }})</span
            ></label
          >
          <div
            class="w-full relative bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Write a qualification then click add')"
              v-model="Qualifications"
              rules="alphaSpaces|min:4|max:50"
              name="Qualifications"
              id="Qualifications"
              type="text"
              class="w-full text-six6 bg-transparent font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none"
            />
            <button
              title="add"
              @click.prevent="handleQualifications"
              :class="locale === 'en' ? 'right-2' : 'left-2'"
              class="bg-three3 border border-three3 font-semibold text-sm transition-all duration-300 text-white w-8 h-8 grid place-items-center place-centent-center rounded-lg shadow-btnShadow absolute top-1/2 -translate-y-1/2 hover:bg-zero3 hover:border-zero3"
              type="button"
            >
              <Icon name="material-symbols:add" />
            </button>
          </div>
          <div
            v-if="QualificationsToAdd"
            class="flex gap-2 flex-warp items-center"
          >
            <div
              v-for="skill in QualificationsToAdd"
              :key="skill"
              class="bg-three3/10 text-three3 rounded-2xl px-4 py-2 flex item-center gap-2"
            >
              <p>{{ skill }}</p>
              <p
                @click="removeQualifications(skill)"
                class="text-a8 cursor-pointer"
              >
                x
              </p>
            </div>
          </div>
        </div>

        <div class="text-seven2 flex items-center w-full font-medium text-lg">
          {{ $t("Reference Endearment") }}:
          <span class="font-normal text-base italic"
            >({{ $t("optional") }})</span
          >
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
              for="name2"
              >{{ $t("Name") }}
              <span class="font-normal text-sm italic"
                >({{ $t("optional") }})</span
              ></label
            >
            <VeeField
              data-aos="fade-left"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Name')"
              rules="alphaSpaces|min:4|max:50"
              name="name2"
              id="name2"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="name2" class="text-red-500 text-sm" />
          </div>
          <div v-auto-animate class="w-full space-y-2">
            <label
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Number"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Contact Number") }}
              <span class="font-normal inline-block text-sm italic"
                >({{ $t("optional") }})</span
              ></label
            >
            <VeeField
              data-aos="fade-down"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Contact Number')"
              rules="numeric|min:4|max:50"
              name="Number"
              id="Number"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="Number" class="text-red-500 text-sm" />
          </div>
        </div>

        <div class="text-seven2 flex items-center w-full font-medium text-lg">
          {{ $t("Position") }}:
          <span class="font-normal text-base italic"
            >({{ $t("optional") }})</span
          >
        </div>

        <!-- <div
          data-aos="fade-left"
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
            for="Position"
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Select Position") }}
            <span class="font-normal text-sm italic"
              >({{ $t("optional") }})</span
            ></label
          >

          <VeeField id="Position" v-slot="{ field }" name="Position">
            <USelectMenu
              v-bind="field"
              class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
              searchable
              :placeholder="$t('Select position')"
              :popper="{ placement: 'bottom',
                  scroll: false,
              
              }"
              size="xl"
              :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
              v-model="selectedDegrees"
              :options="Degrees"
            />
          </VeeField>
        </div> -->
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

        <div class="text-seven2 flex w-full font-medium text-lg">
          {{ $t("Supporting Documents") }}:
          <span class="font-normal text-base italic"
            >({{ $t("optional") }})</span
          >
        </div>

        <label
          ref="dropDownZone"
          class="w-full cursor-pointer rounded-lg border-dashed bg-[#F1FAFF] border border-three3 px-4 py-3"
          for="resume"
        >
          <div v-if="fileToShow" class="w-full relative">
            <button
              @click="
                file = '';
                fileToShow = '';
              "
              type="button"
              :class="locale === 'ar' ? 'left-0' : 'right-0'"
              class="absolute top-0 bg-red-500 text-white rounded-full p-2 w-[30px] place-items-center place-content-center grid h-[30px]"
            >
              x
            </button>
            <p class="text-lg font-medium text-three3">{{ file.name }}</p>
          </div>
          <div v-else v-auto-animate class="flex items-center gap-4">
            <v-lazy-image :src="icon" alt="test" />
            <div class="space-y-2">
              <p class="text-base font-medium text-black">
                {{ $t("Upload your resume") }}
                <span class="text-seven2 italic font-normal"
                  >({{ $t("optional") }})</span
                >
              </p>
              <p class="text-sevenE text-base">
                {{ $t("Drag & Drop or choose files from computer") }}
              </p>
            </div>
          </div>
        </label>
        <VeeField
          @change="changeImg"
          v-model="file"
          type="file"
          class="hidden"
          name="file"
          id="resume"
          accept=".pdf,.doc,.docx"
        />

        <!-- <div
          v-if="fileToShow"
          class="px-4 py-3 w-full bg-gray-200 flex items-center justify-between rounded-lg"
        >
          <p class="text-lg font-medium text-three3">{{ file.name }}</p>
          <p
            class="text-lg cursor-pointer text-seven2"
            @click="
              file = '';
              fileToShow = '';
            "
          >
            x
          </p>
        </div> -->

        <transition-group
          name="fade"
          tag="div"
          mode="out-in"
          v-auto-animate
          class="flex flex-wrap items-center gap-4"
        >
          <label
            key="resume3"
            ref="dropDownZone3"
            v-auto-animate
            class="min-w-[140px] min-h-[160px] basis-[calc(100%/2-1rem)] md:basis-[calc(100%/3-1rem)] lg:basis-[calc(100%/4-1rem)] xl:basis-[calc(100%/5-1rem)] cursor-pointer rounded-lg border-dashed bg-[#F1FAFF] border border-three3"
            for="resume3"
          >
            <div
              class="relative grid place-items-center place-content-center w-full h-[160px]"
              v-if="fileToShow3"
            >
              <button
                @click="
                  file3 = '';
                  fileToShow3 = '';
                "
                type="button"
                class="absolute left-0 top-0 bg-red-500 text-white rounded-full w-[20px] h-[20px] place-items-center place-content-center grid"
              >
                x
              </button>

              <p
                class="text-base text-wrap break-all text-center font-medium text-black"
              >
                {{ file3.name }}
              </p>
            </div>
            <div
              v-else
              v-auto-animate
              class="flex-col px-4 py-7 flex items-center justify-center gap-4"
            >
              <v-lazy-image :src="icon" alt="test" />
              <div class="space-y-2">
                <p class="text-base text-center font-medium text-black">
                  {{ $t("File Uploader") }}
                </p>
                <p
                  class="text-sevenE max-w-[100px] mx-auto text-center text-base"
                >
                  {{ $t("Drag & Drop files here") }}
                </p>
              </div>
            </div>
          </label>
          <VeeField
            key="resumeField"
            @change="changeImg3"
            v-model="file3"
            type="file"
            class="hidden"
            name="file3"
            id="resume3"
            accept=".pdf,.doc,.docx"
          />

          <label
            key="resumeField4"
            ref="dropDownZone4"
            v-if="fileToShow3"
            v-auto-animate
            class="min-w-[140px] basis-[calc(100%/2-1rem)] md:basis-[calc(100%/3-1rem)] lg:basis-[calc(100%/4-1rem)] xl:basis-[calc(100%/5-1rem)] cursor-pointer rounded-lg border-dashed bg-[#F1FAFF] border border-three3 px-4 py-3"
            for="resume4"
          >
            <div
              class="relative grid place-items-center w-full h-full"
              v-if="fileToShow4"
            >
              <button
                @click="
                  file4 = '';
                  fileToShow4 = '';
                "
                type="button"
                class="absolute left-0 top-0 bg-red-500 text-white rounded-full p-2 w-[30px] place-items-center place-content-center grid h-[30px]"
              >
                x
              </button>

              <p class="text-base text-center font-medium text-black">
                {{ file4.name }}
              </p>
            </div>
            <div
              v-else
              v-auto-animate
              class="flex-col flex py-4 items-center justify-center gap-4"
            >
              <v-lazy-image :src="icon" alt="test" />
              <div class="space-y-2">
                <p class="text-base text-center font-medium text-black">
                  {{ $t("File Uploader") }}
                </p>
                <p
                  class="text-sevenE max-w-[100px] mx-auto text-center text-base"
                >
                  {{ $t("Drag & Drop files here") }}
                </p>
              </div>
            </div>
          </label>
          <VeeField
            accept=".pdf,.doc,.docx"
            key="resumeField"
            @change="changeImg4"
            v-model="file4"
            type="file"
            class="hidden"
            name="file4"
            id="resume4"
          />

          <label
            key="resumeField5"
            ref="dropDownZone5"
            v-if="fileToShow3 && fileToShow4"
            v-auto-animate
            class="min-w-[140px] basis-[calc(100%/2-1rem)] md:basis-[calc(100%/3-1rem)] lg:basis-[calc(100%/4-1rem)] xl:basis-[calc(100%/5-1rem)] cursor-pointer rounded-lg border-dashed bg-[#F1FAFF] border border-three3 px-4 py-3"
            for="resume5"
          >
            <div
              class="relative grid place-items-center w-full h-full"
              v-if="fileToShow5"
            >
              <button
                @click="
                  file5 = '';
                  fileToShow5 = '';
                "
                type="button"
                class="absolute left-0 top-0 bg-red-500 text-white rounded-full p-2 w-[30px] place-items-center place-content-center grid h-[30px]"
              >
                x
              </button>

              <p class="text-base text-center font-medium text-black">
                {{ file5.name }}
              </p>
            </div>
            <div
              v-else
              v-auto-animate
              class="flex-col flex py-4 items-center justify-center gap-4"
            >
              <v-lazy-image :src="icon" alt="test" />
              <div class="space-y-2">
                <p class="text-base text-center font-medium text-black">
                  {{ $t("File Uploader") }}
                </p>
                <p
                  class="text-sevenE max-w-[100px] mx-auto text-center text-base"
                >
                  {{ $t("Drag & Drop files here") }}
                </p>
              </div>
            </div>
          </label>
          <VeeField
            accept=".pdf,.doc,.docx"
            key="resumeField5"
            @change="changeImg5"
            v-model="file5"
            type="file"
            class="hidden"
            name="file5"
            id="resume5"
          />

          <label
            key="resumeField6"
            ref="dropDownZone6"
            v-if="fileToShow5 && fileToShow3 && fileToShow4"
            v-auto-animate
            class="min-w-[140px] basis-[calc(100%/2-1rem)] md:basis-[calc(100%/3-1rem)] lg:basis-[calc(100%/4-1rem)] xl:basis-[calc(100%/5-1rem)] cursor-pointer rounded-lg border-dashed bg-[#F1FAFF] border border-three3 px-4 py-3"
            for="resume6"
          >
            <div
              class="relative grid place-items-center w-full h-full"
              v-if="fileToShow6"
            >
              <button
                @click="
                  file6 = '';
                  fileToShow6 = '';
                "
                type="button"
                class="absolute left-0 top-0 bg-red-500 text-white rounded-full p-2 w-[30px] place-items-center place-content-center grid h-[30px]"
              >
                x
              </button>

              <p class="text-base text-center font-medium text-black">
                {{ file6.name }}
              </p>
            </div>
            <div
              v-else
              v-auto-animate
              class="flex-col flex py-4 items-center justify-center gap-4"
            >
              <v-lazy-image :src="icon" alt="test" />
              <div class="space-y-2">
                <p class="text-base text-center font-medium text-black">
                  {{ $t("File Uploader") }}
                </p>
                <p
                  class="text-sevenE max-w-[100px] mx-auto text-center text-base"
                >
                  {{ $t("Drag & Drop files here") }}
                </p>
              </div>
            </div>
          </label>
          <VeeField
            accept=".pdf,.doc,.docx"
            key="resumeField6"
            @change="changeImg6"
            v-model="file6"
            type="file"
            class="hidden"
            name="file6"
            id="resume6"
          />

          <label
            key="resumeField7"
            ref="dropDownZone7"
            v-if="fileToShow6 && fileToShow5 && fileToShow3 && fileToShow4"
            v-auto-animate
            class="min-w-[140px] basis-[calc(100%/2-1rem)] md:basis-[calc(100%/3-1rem)] lg:basis-[calc(100%/4-1rem)] xl:basis-[calc(100%/5-1rem)] cursor-pointer rounded-lg border-dashed bg-[#F1FAFF] border border-three3 px-4 py-3"
            for="resume7"
          >
            <div
              class="relative grid place-items-center w-full h-full"
              v-if="fileToShow7"
            >
              <button
                @click="
                  file7 = '';
                  fileToShow7 = '';
                "
                type="button"
                class="absolute left-0 top-0 bg-red-500 text-white rounded-full p-2 w-[30px] place-items-center place-content-center grid h-[30px]"
              >
                x
              </button>

              <p class="text-base text-center font-medium text-black">
                {{ file7.name }}
              </p>
            </div>
            <div
              v-else
              v-auto-animate
              class="flex-col flex py-4 items-center justify-center gap-4"
            >
              <v-lazy-image :src="icon" alt="test" />
              <div class="space-y-2">
                <p class="text-base text-center font-medium text-black">
                  {{ $t("File Uploader") }}
                </p>
                <p
                  class="text-sevenE max-w-[100px] mx-auto text-center text-base"
                >
                  {{ $t("Drag & Drop files here") }}
                </p>
              </div>
            </div>
          </label>
          <VeeField
            accept=".pdf,.doc,.docx"
            key="resumeField7"
            @change="changeImg7"
            v-model="file7"
            type="file"
            class="hidden"
            name="file7"
            id="resume7"
          />
        </transition-group>

        <!-- <label
          class="w-full cursor-pointer rounded-lg border-dashed bg-[#F1FAFF] border border-three3 px-4 py-3"
          for="resume2"
        >
          <div v-auto-animate class="flex items-center gap-4">
            <v-lazy-image :src="icon" alt="test" />
            <div class="space-y-2">
              <p class="text-base font-medium text-black">
                {{ $t("Upload any additional Documents") }}
                <span class="text-seven2 italic font-normal"
                  >({{ $t("optional") }})</span
                >
              </p>
              <p class="text-sevenE text-base">
                {{
                  $t("Drag & Drop or choose files from computer up to 5 files")
                }}
              </p>
            </div>
          </div>
        </label>
        <VeeField
          @change="changeImg2"
          v-model="file2"
          type="file"
          multiple
          class="hidden"
          name="file"
          id="resume2"
        />
        <template v-if="fileToShow2.length">
          <div
            v-for="file in fileToShow2"
            class="px-4 py-3 w-full bg-gray-200 flex items-center justify-between rounded-lg"
          >
            <p class="text-lg font-medium text-three3">{{ file.name }}</p>
            <p
              class="text-lg cursor-pointer text-seven2"
              @click="fileToShow2 = fileToShow2.filter((f) => f !== file)"
            >
              x
            </p>
          </div>
        </template> -->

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
      </VeeForm>
      <LazyPublicLoading :loading="loading" />
    </LazyPublicGarySetion>
  </section>
</template>

<script setup>
import VLazyImage from "v-lazy-image";
import icon from "@/assets/Icon.svg";
import country22 from "@/assets/countries.json";
import { _10 } from "#tailwind-config/theme/aspectRatio";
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
Company: "company"
Degree: "degree"
Department: "depatment"
Email: "mail@mail.com"
Number: "asfsdfa"
Position: undefined
Qualifications: "" QualificationsToAdd.value
Skills: "" SkillsToAdd.value
University: "helwan"
Years: 1980
city: "Kabul"
country: {label: 'Afghanistan', cities: Array(8)}
file: undefined
file3: undefined
file4: undefined
file5: undefined
file6: undefined
file7: undefined
job: "mega"
last: "last"
mess: "depatment"
name: "mahmoud"
name2: "mmasd"
phone: "01111725505" */
  try {
    loading.value = true;

    const formData = new FormData();
    formData.append("first_name", values.name);
    formData.append("last_name", values.last);
    formData.append("email", values.Email);
    formData.append("phone", values.phone);
    formData.append("country", values.country.label);
    formData.append("city", values.city);
    formData.append("degree", values.Degree);
    formData.append("graduation_year", values.Years);
    formData.append("university", values.University);
    formData.append("recent_job", values.job);
    formData.append("company", values.Company);
    formData.append("department", values.Department);
    formData.append("description", values.mess);
    formData.append("skills[]", Array.from(SkillsToAdd.value));
    formData.append("qualifications[]", Array.from(QualificationsToAdd.value));
    formData.append("name", values.name2);
    formData.append("contact_number", values.Number);
    formData.append("position", values.Position);
    formData.append("resume_file", values.file);
    // formData.append("files", [
    //   values.file3,
    //   values.file4,
    //   values.file5,
    //   values.file6,
    //   values.file7,
    // ]);
    const filesArray = [
      values.file3,
      values.file4,
      values.file5,
      values.file6,
      values.file7,
    ];
    filesArray.forEach((file, index) => {
      if (file) {
        formData.append(`files[${index}]`, file);
      }
    });

    // Make the POST request with FormData
    const response = await $fetch(`${url}/careers`, {
      method: "POST",
      body: formData,
      // headers: {
      //   "Content-Type": "Application/json",
      // },
    });

    toast.add({
      title: response.message,
      type: "success",
      icon: "i-heroicons-check-badge",
      color: "green",
    });
    resetForm();
    loading.value = false;
    router.push(localePath("/"));
  } catch (error) {
    loading.value = false;

    console.log(error.message);
    handleBackendErrors(error?.data || error?.message);
  }
};
const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};
const router = useRouter();
const localePath = useLocalePath();
const { t, locale } = useI18n();
useSeoMeta({
  title: t("seoMega.careers.title"), // Dynamically set based on language
  description: t("seoMega.careers.description"), // Dynamically set based on language
  ogTitle: t("seoMega.careers.title"),
  ogDescription: t("seoMega.careers.description"),
  ogUrl: `https://medical-lake-pi.vercel.app/${locale.value}/careers`,
  ogImage: "https://medical-lake-pi.vercel.app/logo.webp",
  ogImageAlt: t("altText.logo"),
  ogSiteName: t("seoMega.careers.title"),
  ogType: "website",
  ogImageType: "image/webp",
  ogImageUrl: "https://medical-lake-pi.vercel.app/logo.webp",
  ogLocale: locale.value,
  ogLocaleAlternate: locale.value === "en" ? "ar" : "en", // Alternate language
  twitterTitle: t("seoMega.careers.title"),
  twitterDescription: t("seoMega.careers.description"),
  twitterImage: "https://medical-lake-pi.vercel.app/logo.webp",
  twitterCard: "summary",
  fbAppId: "123456789",
});

const selectedCities = ref();

const Countries = ref(
  Object.entries(country22).map(([country, cities]) => ({
    label: country,
    cities,
  }))
);

const selectedCountries = ref();

watch(selectedCountries, (newD) => {
  selectedCities.value = "";
  cities.value = newD.cities;
});

const cities = ref([]);

const Degrees = ref([]);
const selectedDegrees = ref();

const Faculties = ref([]);
const selectedFaculties = ref();

const Institutes = ref([]);
const selectedInstitutes = ref();

const startYear = 1980;
const currentYear = new Date().getFullYear();
const Years = ref(
  Array.from({ length: currentYear - startYear + 1 }, (_, i) => startYear + i)
);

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

const dropDownZone = ref(null);
const dropDownZone3 = ref(null);
const dropDownZone4 = ref(null);
const dropDownZone5 = ref(null);
const dropDownZone6 = ref(null);
const dropDownZone7 = ref(null);
useDropZone(dropDownZone, (files) => {
  if (files) {
    file.value = files[0];
    fileToShow.value = file.value;
  }
});

const changeImg3 = (event) => {
  const file = event.target.files[0];
  if (file) {
    console.log(file);
    fileToShow3.value = file3;
  }
};

useDropZone(dropDownZone3, (files) => {
  if (files) {
    file3.value = files[0];
    fileToShow3.value = file3.value;
  }
});
const changeImg4 = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow4.value = file4;
  }
};
useDropZone(dropDownZone4, (files) => {
  if (files) {
    file4.value = files[0];
    fileToShow4.value = file4.value;
  }
});
const changeImg5 = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow5.value = file5;
  }
};
useDropZone(dropDownZone5, (files) => {
  if (files) {
    file5.value = files[0];
    fileToShow5.value = file5.value;
  }
});
const changeImg6 = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow6.value = file6;
  }
};
useDropZone(dropDownZone6, (files) => {
  if (files) {
    file6.value = files[0];
    fileToShow6.value = file6.value;
  }
});
const changeImg7 = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow7.value = file7;
  }
};

useDropZone(dropDownZone7, (files) => {
  if (files) {
    console.log(files[0]);

    fileToShow7.value = file7.value;
  }
});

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
</script>
<style scoped>
.test {
  background: linear-gradient(
    360deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.85) 100%
  );
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
