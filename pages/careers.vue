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
          class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
        >
          <div
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            v-auto-animate
            class="w-full space-y-2"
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
                :popper="{ placement: 'bottom' }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedCities"
                :options="cities"
              />
            </VeeField>

            <VeeErrorMessage name="city" class="text-red-600 text-lg" />
          </div>
          <div
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            v-auto-animate
            class="w-full space-y-2"
          >
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="country"
              class="text-three4 text-sm font-medium capitalize"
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
                :popper="{ placement: 'bottom' }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedCountries"
                :options="Countries"
              />
            </VeeField>

            <VeeErrorMessage name="country" class="text-red-600 text-lg" />
          </div>
        </div>

        <p class="text-seven2 flex w-full font-medium text-lg">
          {{ $t("Educational Background") }}:
        </p>

        <div
          class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
        >
          <div
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            v-auto-animate
            class="w-full space-y-2"
          >
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="degree"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Degree") }}</label
            >
            <VeeField
              rules="required"
              id="degree"
              v-slot="{ field }"
              name="degree"
            >
              <USelectMenu
                v-bind="field"
                class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
                searchable
                :placeholder="$t('select degree')"
                :popper="{ placement: 'bottom' }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedDegrees"
                :options="Degrees"
              />
            </VeeField>

            <VeeErrorMessage name="degree" class="text-red-600 text-lg" />
          </div>
          <div
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            v-auto-animate
            class="w-full space-y-2"
          >
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Faculty"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Faculty") }}</label
            >
            <VeeField
              rules="required"
              id="Faculty"
              v-slot="{ field }"
              name="Faculty"
            >
              <USelectMenu
                v-bind="field"
                class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
                searchable
                :placeholder="$t('select faculty')"
                :popper="{ placement: 'bottom' }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedFaculties"
                :options="Faculties"
              />
            </VeeField>

            <VeeErrorMessage name="country" class="text-red-600 text-lg" />
          </div>
        </div>

        <div
          class="flex justify-center gap-4 xl:flex-row flex-col xl:gap-8 w-full"
        >
          <div
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            v-auto-animate
            class="w-full space-y-2"
          >
            <label
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              for="Institute"
              class="text-three4 text-sm font-medium capitalize"
              >{{ $t("Institute") }}</label
            >
            <VeeField
              rules="required"
              id="Institute"
              v-slot="{ field }"
              name="Institute"
            >
              <USelectMenu
                v-bind="field"
                class="w-full bg-white border rounded-lg border-d0 text-base text-six6 font-normal shadow-form ring-0"
                searchable
                :placeholder="$t('select institute')"
                :popper="{ placement: 'bottom' }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedInstitutes"
                :options="Institutes"
              />
            </VeeField>

            <VeeErrorMessage name="Institute" class="text-red-600 text-lg" />
          </div>
          <div
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="100"
            v-auto-animate
            class="w-full space-y-2"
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
                :popper="{ placement: 'bottom' }"
                size="xl"
                :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
                v-model="selectedYears"
                :options="Years"
              />
            </VeeField>

            <VeeErrorMessage name="Years" class="text-red-600 text-lg" />
          </div>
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
            <VeeErrorMessage name="job" class="text-red-600 text-lg" />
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
            <VeeErrorMessage name="Company" class="text-red-600 text-lg" />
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
          <VeeErrorMessage name="Department" class="text-red-600 text-lg" />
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
          <VeeErrorMessage name="mess" class="text-red-600 text-lg" />
        </div>

        <div class="text-seven2 flex w-full font-medium text-lg">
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
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Skills") }}
            <span class="font-normal text-sm italic"
              >({{ $t("optional") }})</span
            ></label
          >
          <VeeField
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            @keyup.enter="handleSkills"
            :placeholder="$t('Skills')"
            v-model="Skills"
            rules="alphaSpaces|min:4|max:50"
            name="Skills"
            id="Skills"
            type="text"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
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
            class="text-three4 text-sm font-medium capitalize"
            >{{ $t("Qualifications") }}
            <span class="font-normal text-sm italic"
              >({{ $t("optional") }})</span
            ></label
          >
          <VeeField
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-easing="ease-out-cubic"
            data-aos-delay="200"
            @keyup.enter="handleQualifications"
            :placeholder="$t('Qualifications')"
            v-model="Qualifications"
            rules="alphaSpaces|min:4|max:50"
            name="Qualifications"
            id="Qualifications"
            type="text"
            class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
          />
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

        <div class="text-seven2 flex w-full font-medium text-lg">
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
            <VeeErrorMessage name="name2" class="text-red-600 text-lg" />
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
              <span class="font-normal text-sm italic"
                >({{ $t("optional") }})</span
              ></label
            >
            <VeeField
              data-aos="fade-down"
              data-aos-duration="300"
              data-aos-easing="ease-out-cubic"
              data-aos-delay="200"
              :placeholder="$t('Contact Number')"
              rules="alphaSpaces|min:4|max:50"
              name="Number"
              id="Number"
              type="text"
              class="w-full text-six6 font-normal text-base placeholder:text-base placeholder:text-six6 placeholder:font-normal outline-none bg-white border border-d0 shadow-form rounded-lg py-3 px-4"
            />
            <VeeErrorMessage name="Number" class="text-red-600 text-lg" />
          </div>
        </div>

        <div class="text-seven2 flex w-full font-medium text-lg">
          {{ $t("Position") }}:
          <span class="font-normal text-base italic"
            >({{ $t("optional") }})</span
          >
        </div>
        <div
          data-aos="fade-left"
          data-aos-duration="300"
          data-aos-easing="ease-out-cubic"
          data-aos-delay="100"
          v-auto-animate
          class="w-full space-y-2"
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
              :popper="{ placement: 'bottom' }"
              size="xl"
              :ui="{ color: { white: { outline: 'bg-white ring-0' } } }"
              v-model="selectedDegrees"
              :options="Degrees"
            />
          </VeeField>
        </div>

        <div class="text-seven2 flex w-full font-medium text-lg">
          {{ $t("Supporting Documents") }}:
          <span class="font-normal text-base italic"
            >({{ $t("optional") }})</span
          >
        </div>

        <label
          class="w-full cursor-pointer rounded-lg border-dashed bg-[#F1FAFF] border border-three3 px-4 py-3"
          for="resume"
        >
          <div v-auto-animate class="flex items-center gap-4">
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
        />

        <div
          v-if="fileToShow"
          class="px-4 py-3 w-full bg-gray-200 flex items-center justify-between rounded-lg"
        >
          <p class="text-lg font-medium text-three3">{{ file.name }}</p>
          <p class="text-lg cursor-pointer text-seven2" @click="file = ''">x</p>
        </div>
        <label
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
                {{ $t("Drag & Drop or choose files from computer") }}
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
            <p class="text-lg font-medium text-three3">{{ file }}</p>
            <p
              class="text-lg cursor-pointer text-seven2"
              @click="fileToShow2 = fileToShow2.filter((f) => f !== file)"
            >
              x
            </p>
          </div>
        </template>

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
  title: t("seoMega.careers.title"), // Dynamically set based on language
  description: t("seoMega.careers.description"), // Dynamically set based on language
  ogTitle: t("seoMega.careers.title"),
  ogDescription: t("seoMega.careers.description"),
  ogUrl: `https://medical-lake-pi.vercel.app/${locale.value}/careers`,
  ogImage: "https://medical-lake-pi.vercel.app/logo.png",
  ogImageAlt: t("altText.logo"),
  ogSiteName: t("seoMega.careers.title"),
  ogType: "website",
  ogImageType: "image/png",
  ogImageUrl: "https://medical-lake-pi.vercel.app/logo.png",
  ogLocale: locale.value,
  ogLocaleAlternate: locale.value === "en" ? "ar" : "en", // Alternate language
  twitterTitle: t("seoMega.careers.title"),
  twitterDescription: t("seoMega.careers.description"),
  twitterImage: "https://medical-lake-pi.vercel.app/logo.png",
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
      title: $t("Value Already Exists"),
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
const fileToShow = ref();
const fileToShow2 = ref([]);
const file2 = ref([]);
const changeImg = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileToShow.value = file.name;
  }
};
const changeImg2 = (event) => {
  const file = event.target.files;
  const test = event.target.files[0];
  if (test) {
    if (file.length > 5) {
      toast.add({
        title: $t("can add up to 5 files"),
        type: "error",
        icon: "i-icon-park-outline-error",
        color: "red",
      });
      return;
    }
    file.forEach((f) => {
      fileToShow2.value.push(f.name);
    });
  }
};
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
