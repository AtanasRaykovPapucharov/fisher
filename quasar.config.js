// Configuration for your app
// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file

import { defineConfig } from "#q-app";

export default defineConfig((ctx) => {
  return {
    boot: ["fonts", "i18n", "settings"],

    css: ["app.scss"],

    extras: ["material-icons"],

    build: {
      target: {
        browser: "baseline-widely-available",
      },
      // history mode -> clean URLs like /rules (see vercel.json for SPA rewrites)
      vueRouterMode: "history",
      publicPath: "/theangler/",

      vitePlugins: [
        [
          "@intlify/unplugin-vue-i18n/vite",
          {
            ssr: ctx.mode.ssr || ctx.mode.ssg,
            include: [ctx.appPaths.resolve.app("src/i18n")],
          },
        ],
      ],
    },

    devServer: {
      open: false,
    },

    framework: {
      config: {
        dark: false,
        notify: { position: "top", timeout: 2200 },
        loadingBar: { color: "accent" },
      },
      iconSet: "material-icons",
      lang: "bg",
      plugins: ["Notify", "Dialog", "LocalStorage", "Meta"],
    },

    animations: [
      "fadeIn",
      "fadeOut",
      "fadeInUp",
      "zoomIn",
      "bounceIn",
      "tada",
      "headShake",
    ],
  };
});
