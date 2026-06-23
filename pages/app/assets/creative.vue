<script setup lang="ts">
import { Image as ImageIcon, Upload } from "lucide-vue-next";

useHead({ title: "Creative — Solvomo" });

interface CreativeAsset {
  id: string;
  name: string;
  format: string;
  platform: string;
  hue: number;
  image?: string;
}

// creative_1/creative_2 are real sample creatives from api/public/playground.
const assets: CreativeAsset[] = [
  { id: "a1", name: "Summer UGC — Reels", format: "REELS", platform: "Instagram", hue: 210, image: "/playground/creative_1.png" },
  { id: "a2", name: "Hero Banner — Feed", format: "IMAGE", platform: "Meta Ads", hue: 250, image: "/playground/creative_2.png" },
  { id: "a3", name: "Product Carousel", format: "CAROUSEL", platform: "Meta Ads", hue: 280 },
  { id: "a4", name: "Discount Story", format: "STORY", platform: "Instagram", hue: 320 },
  { id: "a5", name: "Lifestyle Video", format: "VIDEO", platform: "TikTok", hue: 190 },
  { id: "a6", name: "Search Headline Set", format: "TEXT", platform: "Google Ads", hue: 230 },
];
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Assets"
      description="Creative, audiences, variants, datasources, and budgets for this brand."
      dense
      metadata-tight
      hide-context
    >
      <template #actions>
        <button type="button" class="app-button button-primary text-sm">
          <Upload class="h-4 w-4" :stroke-width="1.9" />
          Upload creative
        </button>
      </template>
    </PageHeader>

    <AssetsTabs />

    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      <SurfaceCard
        v-for="asset in assets"
        :key="asset.id"
        variant="frame"
        padding="none"
        class="overflow-hidden border border-black/[0.06]"
      >
        <div
          class="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden"
          :style="asset.image ? {} : { background: `linear-gradient(145deg, hsl(${asset.hue}, 60%, 92%), hsl(${asset.hue + 30}, 55%, 82%))` }"
        >
          <img
            v-if="asset.image"
            :src="asset.image"
            :alt="asset.name"
            class="h-full w-full object-cover"
            loading="lazy"
          />
          <ImageIcon v-else class="h-8 w-8 text-black/30" :stroke-width="1.5" />
        </div>
        <div class="px-4 py-3.5">
          <p class="truncate text-[14px] font-semibold text-black">{{ asset.name }}</p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            <StatusBadge :label="asset.format" variant="neutral" />
            <StatusBadge :label="asset.platform" variant="info" />
          </div>
        </div>
      </SurfaceCard>
    </div>
  </div>
</template>
