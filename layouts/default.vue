<template>
  <section>
    <DelayHydration>
      <div class="overflow-hidden">
        <LazyHeaderComponent />
        <slot></slot>
        
      </div>
    </DelayHydration>
  </section>
</template>
