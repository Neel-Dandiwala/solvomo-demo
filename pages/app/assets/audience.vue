<script setup lang="ts">
import { Users } from "lucide-vue-next";

useHead({ title: "Audience — Solvomo" });

const segments = [
  { id: "s1", name: "Cart Abandoners — 7 day", type: "Retargeting", size: "48.2K", roas: "4.7x" },
  { id: "s2", name: "Lookalike 2% — Purchasers", type: "Lookalike", size: "1.2M", roas: "3.2x" },
  { id: "s3", name: "Engaged — Reels viewers", type: "Interest based", size: "320K", roas: "3.8x" },
  { id: "s4", name: "Broad — US 25-44", type: "Broad", size: "12.4M", roas: "2.6x" },
];
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader title="Assets" description="Creative, audiences, variants, datasources, and budgets for this brand." dense metadata-tight hide-context>
      <template #actions>
        <button type="button" class="app-button button-primary text-sm">New audience</button>
      </template>
    </PageHeader>

    <AssetsTabs />

    <div class="grid gap-4 sm:grid-cols-2">
      <SurfaceCard v-for="seg in segments" :key="seg.id" variant="frame" padding="md" class="border border-black/[0.06]">
        <div class="flex items-start gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-black/8 bg-black/[0.025] text-black/62">
            <Users class="h-5 w-5" :stroke-width="1.9" />
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-[15px] font-semibold text-black">{{ seg.name }}</p>
            <div class="mt-2"><StatusBadge :label="seg.type" variant="neutral" /></div>
          </div>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-3 border-t border-black/[0.06] pt-4">
          <div>
            <p class="sv-section-title">Est. size</p>
            <p class="mt-1.5 text-[16px] font-semibold text-black">{{ seg.size }}</p>
          </div>
          <div>
            <p class="sv-section-title">ROAS</p>
            <p class="mt-1.5 text-[16px] font-semibold text-black">{{ seg.roas }}</p>
          </div>
        </div>
      </SurfaceCard>
    </div>
  </div>
</template>
