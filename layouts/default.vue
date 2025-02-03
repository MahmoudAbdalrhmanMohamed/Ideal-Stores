<template>
  <section>
    <DelayHydration>
      <div class="overflow-hidden">
        <LazyHeaderComponent />
        <slot></slot>
        <LazyFooterComponent />
      </div>
    </DelayHydration>
  </section>
</template>
