// Solvomo demo — static Nuxt site reusing app2's real components & design system.
// No auth, no API: workspace/brand context is seeded by plugins/seed.ts and all
// page data is mocked.
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  components: [{ path: "~/components", pathPrefix: false }],
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxtjs/tailwindcss"],
  app: {
    head: {
      title: "Solvomo — Demo",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "theme-color", content: "#FFFFFF" },
      ],
      link: [{ rel: "icon", type: "image/png", href: "/logo_transparent.png" }],
    },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        "/app",
        "/app/dashboards",
        "/app/insights",
        "/app/simulation",
        "/app/simulation/demo/results",
        "/app/connections",
        "/app/spend",
        "/app/settings",
        "/app/evolve",
        "/app/assets/creative",
        "/app/assets/audience",
        "/app/assets/variants",
        "/app/assets/datasources",
        "/app/assets/budgets",
      ],
    },
    routeRules: {
      "/": { redirect: { to: "/app", statusCode: 301 } },
    },
  },
});
