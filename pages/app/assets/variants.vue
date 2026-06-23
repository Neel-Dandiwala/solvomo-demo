<script setup lang="ts">
useHead({ title: "Variants — Solvomo" });

const columns = [
  { key: "label", label: "Variant" },
  { key: "platform", label: "Platform" },
  { key: "format", label: "Format" },
  { key: "headline", label: "Headline" },
  { key: "status", label: "Status" },
];
const rows = [
  { id: "v1", label: "Variant A", platform: "Instagram", format: "REELS", headline: "Summer, your way", status: "Ready" },
  { id: "v2", label: "Variant B", platform: "Meta Ads", format: "IMAGE", headline: "30% off everything", status: "Ready" },
  { id: "v3", label: "Variant C", platform: "TikTok", format: "VIDEO", headline: "Move with Northwind", status: "Draft" },
  { id: "v4", label: "Variant D", platform: "Google Ads", format: "TEXT", headline: "Shop the summer sale", status: "Draft" },
];

function statusVariant(label: string) {
  return label === "Ready" ? ("success" as const) : ("neutral" as const);
}
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader title="Assets" description="Creative, audiences, variants, datasources, and budgets for this brand." dense metadata-tight hide-context>
      <template #actions>
        <NuxtLink to="/app/simulation" class="app-button button-primary text-sm">Use in simulation</NuxtLink>
      </template>
    </PageHeader>

    <AssetsTabs />

    <SurfaceCard variant="frame" padding="none" class="overflow-hidden border border-black/[0.06]">
      <DataTable :columns="columns" :rows="rows" row-key="id">
        <template #cell-platform="{ row }">
          <StatusBadge :label="String(row.platform)" variant="info" />
        </template>
        <template #cell-format="{ row }">
          <StatusBadge :label="String(row.format)" variant="neutral" />
        </template>
        <template #cell-status="{ row }">
          <StatusBadge :label="String(row.status)" :variant="statusVariant(String(row.status))" />
        </template>
      </DataTable>
    </SurfaceCard>
  </div>
</template>
