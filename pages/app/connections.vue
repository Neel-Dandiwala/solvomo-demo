<script setup lang="ts">
import { Search } from "lucide-vue-next";
import type { ConnectionsDirectoryItem } from "~/composables/useConnectionsTab";

useHead({ title: "Connections — Solvomo" });

// Real connector directory (slugs, names, categories, and logo files mirror the
// API connections manifest at api/public/images/integrations).
const directory: ConnectionsDirectoryItem[] = [
  { slug: "metaads", name: "Meta Ads", is_active: true, categories: ["ads", "social"], logo_file: "metaads.png" },
  { slug: "googleads", name: "Google Ads", is_active: true, categories: ["ads"], logo_file: "googleads.png" },
  { slug: "instagram", name: "Instagram", is_active: true, categories: ["social"], logo_file: "instagram.png" },
  { slug: "tiktok", name: "TikTok", is_active: true, categories: ["social"], logo_file: "tiktok.png" },
  { slug: "tiktokads", name: "TikTok Ads", is_active: false, categories: ["ads", "social"], logo_file: "tiktokads.png" },
  { slug: "linkedinads", name: "LinkedIn Ads", is_active: false, categories: ["ads"], logo_file: "linkedinads.png" },
  { slug: "pinterestads", name: "Pinterest Ads", is_active: false, categories: ["ads", "social"], logo_file: "pinterestads.png" },
  { slug: "snapchatads", name: "Snapchat Ads", is_active: false, categories: ["ads", "social"], logo_file: "snapchatads.png" },
  { slug: "redditads", name: "Reddit Ads", is_active: false, categories: ["ads", "social"], logo_file: "redditads.png" },
  { slug: "twitterads", name: "X Ads", is_active: false, categories: ["ads", "social"], logo_file: "twitterads.png" },
  { slug: "microsoftads", name: "Microsoft Ads", is_active: false, categories: ["ads"], logo_file: "microsoftads.png" },
  { slug: "googledv360", name: "Display & Video 360", is_active: false, categories: ["ads"], logo_file: "googledv360.png" },
  { slug: "googlecm360", name: "Campaign Manager 360", is_active: false, categories: ["ads"], logo_file: "googlecm360.png" },
  { slug: "googlesa360", name: "Search Ads 360", is_active: false, categories: ["ads"], logo_file: "googlesa360.png" },
  { slug: "openaiads", name: "OpenAI Ads", is_active: false, categories: ["ads"], logo_file: "openaiads.png" },
  { slug: "facebook", name: "Facebook", is_active: false, categories: ["social"], logo_file: "facebook.png" },
  { slug: "linkedin", name: "LinkedIn", is_active: false, categories: ["social"], logo_file: "linkedin.png" },
  { slug: "threads", name: "Threads", is_active: false, categories: ["social"], logo_file: "threads.png" },
  { slug: "youtube", name: "YouTube", is_active: false, categories: ["social"], logo_file: "youtube.png" },
];

const filters = [
  { id: "all", label: "All" },
  { id: "ads", label: "Ads" },
  { id: "social", label: "Social" },
];

const activeFilter = ref("all");
const query = ref("");

const filtered = computed(() =>
  directory.filter((item) => {
    const matchesFilter = activeFilter.value === "all" || item.categories.includes(activeFilter.value);
    const matchesQuery = !query.value || item.name.toLowerCase().includes(query.value.toLowerCase());
    return matchesFilter && matchesQuery;
  }),
);

const connectedCount = computed(() => directory.filter((i) => i.is_active).length);

function logoSrc(item: ConnectionsDirectoryItem) {
  return item.logo_file ? `/images/integrations/${item.logo_file}` : undefined;
}
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Connections"
      description="Connect ad platforms, analytics, CRM, and accounting to power your reporting and simulations."
      dense
      metadata-tight
      hide-context
    >
      <template #actions>
        <span class="inline-flex items-center rounded-full border border-black/10 bg-black/[0.02] px-3 py-1.5 text-[12px] font-semibold text-black/55">
          {{ connectedCount }} connected
        </span>
      </template>
    </PageHeader>

    <FilterBar compact>
      <div class="flex min-w-0 flex-col gap-1.5">
        <span class="sv-section-title">Category</span>
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="option in filters"
            :key="option.id"
            type="button"
            class="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition"
            :class="activeFilter === option.id ? 'border-black bg-black text-white' : 'border-black/10 bg-white text-black/60'"
            @click="activeFilter = option.id"
          >
            {{ option.label }}
          </button>
        </div>
      </div>
      <div class="flex flex-col gap-1.5">
        <label for="conn-search" class="sv-section-title">Search</label>
        <div class="relative">
          <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/35" :stroke-width="1.9" />
          <input
            id="conn-search"
            v-model="query"
            type="text"
            placeholder="Find an integration…"
            class="app-control min-w-[14rem] pl-9"
          />
        </div>
      </div>
    </FilterBar>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <IntegrationConnectionCard
        v-for="item in filtered"
        :key="item.slug"
        :item="item"
        :logo-src="logoSrc(item)"
        :can-connect="!item.is_active"
        :can-deactivate="item.is_active"
      />
    </div>

    <EmptyState
      v-if="!filtered.length"
      title="No integrations match"
      description="Try a different category or clear your search."
    />
  </div>
</template>
