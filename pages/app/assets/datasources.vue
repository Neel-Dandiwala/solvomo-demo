<script setup lang="ts">
import { Database } from "lucide-vue-next";

useHead({ title: "Datasources — Solvomo" });

const sources = [
  { id: "d1", name: "Meta Ads", rows: "1.2M rows", freshness: "Synced 4m ago", status: "Healthy" },
  { id: "d2", name: "Google Ads", rows: "684K rows", freshness: "Synced 6m ago", status: "Healthy" },
  { id: "d3", name: "GA4", rows: "3.4M rows", freshness: "Synced 12m ago", status: "Healthy" },
  { id: "d4", name: "Shopify", rows: "92K rows", freshness: "Synced 18m ago", status: "Healthy" },
  { id: "d5", name: "Instagram", rows: "210K rows", freshness: "Synced 2h ago", status: "Stale" },
];

function statusVariant(label: string) {
  return label === "Healthy" ? ("success" as const) : ("warning" as const);
}
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader title="Assets" description="Creative, audiences, variants, datasources, and budgets for this brand." dense metadata-tight hide-context>
      <template #actions>
        <NuxtLink to="/app/connections" class="app-button button-secondary text-sm">Manage connections</NuxtLink>
      </template>
    </PageHeader>

    <AssetsTabs />

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SurfaceCard v-for="src in sources" :key="src.id" variant="frame" padding="md" class="border border-black/[0.06]">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-black/8 bg-black/[0.025] text-black/62">
              <Database class="h-5 w-5" :stroke-width="1.9" />
            </div>
            <p class="text-[15px] font-semibold text-black">{{ src.name }}</p>
          </div>
          <StatusBadge :label="src.status" :variant="statusVariant(src.status)" />
        </div>
        <div class="mt-4 border-t border-black/[0.06] pt-4 text-[13px] text-black/55">
          <p>{{ src.rows }}</p>
          <p class="mt-1 text-black/45">{{ src.freshness }}</p>
        </div>
      </SurfaceCard>
    </div>
  </div>
</template>
