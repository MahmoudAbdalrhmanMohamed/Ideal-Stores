import VueLazyload from "vue-lazyload";
import loadimage from "@/assets/loading.svg";
import errorimage from "@/assets/error.webp";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(VueLazyload, {
    preLoad: 1,
    error: errorimage,
    loading: loadimage,
    attempt: 1,
    lazyComponent: true,
    observer: true,
  });
});
