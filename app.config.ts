export default defineAppConfig({
  ui: {
    strategy: "override",
    primary: "white",
    notifications: {
      wrapper: "fixed w-fit h-fit z-[80]",
    },
    modal: {
      overlay: {
        background:
          "bg-black/80 dark:bg-black/80 backdrop-blur-lg cursor-pointer",
      },
    },
  },
});
