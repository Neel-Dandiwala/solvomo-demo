<script setup lang="ts">
useHead({ title: "Budgets — Solvomo" });

const columns = [
  { key: "name", label: "Budget" },
  { key: "channel", label: "Channel" },
  { key: "planned", label: "Planned" },
  { key: "spent", label: "Spent" },
  { key: "pace", label: "Pace" },
];
const rows = [
  { id: "b1", name: "Q3 Paid Social", channel: "Meta Ads", planned: "$60.0K", spent: "$24.6K", pace: "On track" },
  { id: "b2", name: "Q3 Search", channel: "Google Ads", planned: "$28.0K", spent: "$13.2K", pace: "On track" },
  { id: "b3", name: "Summer Push", channel: "Instagram", planned: "$18.0K", spent: "$10.4K", pace: "Ahead" },
];

function statusVariant(label: string) {
  return label === "Ahead" ? ("warning" as const) : ("success" as const);
}
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader title="Assets" description="Creative, audiences, variants, datasources, and budgets for this brand." dense metadata-tight hide-context>
      <template #actions>
        <button type="button" class="app-button button-primary text-sm">New budget</button>
      </template>
    </PageHeader>

    <AssetsTabs />

    <SurfaceCard variant="frame" padding="none" class="overflow-hidden border border-black/[0.06]">
      <DataTable :columns="columns" :rows="rows" row-key="id">
        <template #cell-channel="{ row }">
          <StatusBadge :label="String(row.channel)" variant="neutral" />
        </template>
        <template #cell-pace="{ row }">
          <StatusBadge :label="String(row.pace)" :variant="statusVariant(String(row.pace))" />
        </template>
      </DataTable>
    </SurfaceCard>
  </div>
</template>
