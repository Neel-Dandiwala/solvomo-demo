<script setup lang="ts">
const tabs = [
  { label: "Creative", to: "/app/assets/creative" },
  { label: "Audience", to: "/app/assets/audience" },
  { label: "Variants", to: "/app/assets/variants" },
  { label: "Datasources", to: "/app/assets/datasources" },
  { label: "Budgets", to: "/app/assets/budgets" },
];
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <NuxtLink
      v-for="tab in tabs"
      :key="tab.to"
      :to="tab.to"
      class="inline-flex min-h-[2.5rem] items-center rounded-full border px-4 py-2 text-sm font-semibold transition"
      active-class="border-black bg-black text-white"
      exact-active-class="border-black bg-black text-white"
      :class="'border-black/10 bg-white text-black/60 hover:border-black/16 hover:text-black'"
    >
      {{ tab.label }}
    </NuxtLink>
  </div>
</template>
