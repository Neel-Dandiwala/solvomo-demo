<script setup lang="ts">
import { Download, TrendingUp, Wallet, Target, Users } from "lucide-vue-next";

useHead({ title: "Dashboards — Solvomo" });

const kpis = [
  { title: "Total Spend", value: "$48.2K", delta: "+6.4% vs prev", helper: "Paid + tracked", tone: "info" as const, icon: Wallet, trend: [32, 38, 36, 44, 50, 47, 55, 52, 60] },
  { title: "Attributed Revenue", value: "$184.6K", delta: "+11.2% vs prev", helper: "Multi-touch", tone: "success" as const, icon: TrendingUp, trend: [60, 72, 68, 84, 92, 88, 104, 112, 120] },
  { title: "Blended ROAS", value: "3.8x", delta: "+0.3x vs prev", helper: "Revenue / spend", tone: "success" as const, icon: Target, trend: [30, 32, 31, 34, 36, 35, 37, 38, 38] },
  { title: "CAC", value: "$41.20", delta: "-4.1% vs prev", helper: "Blended", tone: "neutral" as const, icon: Users, trend: [48, 46, 47, 45, 44, 43, 42, 42, 41] },
];

const chartLabels = ["Jun 1", "Jun 5", "Jun 10", "Jun 15", "Jun 20", "Jun 25", "Jun 30"];
const chartSeries = [
  { label: "Spend", color: "product" as const, values: [4200, 4800, 4600, 5200, 5800, 5500, 6200] },
  { label: "Revenue", color: "depth" as const, values: [16000, 18400, 17600, 20800, 23200, 22000, 25600] },
];

const campaignColumns = [
  { key: "name", label: "Campaign" },
  { key: "channel", label: "Channel" },
  { key: "spend", label: "Spend", class: "tabular-nums" },
  { key: "revenue", label: "Revenue", class: "tabular-nums" },
  { key: "roas", label: "ROAS", class: "tabular-nums" },
  { key: "status", label: "Status" },
];

const campaignRows = [
  { id: "c1", name: "Summer Sale — Prospecting", channel: "Meta Ads", spend: "$12,400", revenue: "$52,800", roas: "4.3x", status: "Scaling" },
  { id: "c2", name: "Brand Search", channel: "Google Ads", spend: "$8,200", revenue: "$41,000", roas: "5.0x", status: "Healthy" },
  { id: "c3", name: "Retargeting — Cart Abandoners", channel: "Meta Ads", spend: "$6,100", revenue: "$28,700", roas: "4.7x", status: "Healthy" },
  { id: "c4", name: "Lookalike 2% — Reels", channel: "Instagram", spend: "$9,800", revenue: "$31,400", roas: "3.2x", status: "Watch" },
  { id: "c5", name: "Cold Prospecting — Broad", channel: "Meta Ads", spend: "$11,700", revenue: "$30,700", roas: "2.6x", status: "Underpacing" },
];

function statusVariant(label: string) {
  switch (label) {
    case "Scaling":
    case "Healthy":
      return "success" as const;
    case "Watch":
      return "warning" as const;
    case "Underpacing":
      return "danger" as const;
    default:
      return "neutral" as const;
  }
}

function spendFormatter(value: number) {
  return `$${(value / 1000).toFixed(0)}K`;
}
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Dashboards"
      description="Blended performance across connected ad platforms."
      dense
      metadata-tight
      hide-context
    >
      <template #actions>
        <button type="button" class="app-button button-secondary text-sm">
          <Download class="h-4 w-4" :stroke-width="1.9" />
          Export
        </button>
        <NuxtLink to="/app/simulation" class="app-button button-primary text-sm">New simulation</NuxtLink>
      </template>
    </PageHeader>

    <section class="grid grid-cols-12 content-start items-start gap-3 lg:gap-4">
      <AnalyticsMetricCard
        v-for="item in kpis"
        :key="item.title"
        class="col-span-12 sm:col-span-6 xl:col-span-3"
        :title="item.title"
        :value="item.value"
        :delta="item.delta"
        :helper="item.helper"
        :tone="item.tone"
        :icon="item.icon"
        :trend="item.trend"
        dense
      />
    </section>

    <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 class="sv-card-title">Spend vs revenue</h3>
          <p class="mt-0.5 text-[13px] text-black/50">Daily, last 30 days</p>
        </div>
        <StatusBadge label="Daily actual" variant="info" />
      </div>
      <div class="mt-4 border-t border-black/[0.06] pt-4">
        <AnalyticsLineChart
          :labels="chartLabels"
          :series="chartSeries"
          :value-formatter="spendFormatter"
          variant="area"
        />
      </div>
    </SurfaceCard>

    <SurfaceCard variant="frame" padding="none" class="border border-black/[0.06] overflow-hidden">
      <div class="flex items-center justify-between gap-3 p-6 sm:p-7">
        <h3 class="sv-card-title">Campaign performance</h3>
        <span class="text-[12px] font-semibold text-black/45">Last 30 days</span>
      </div>
      <DataTable
        :columns="campaignColumns"
        :rows="campaignRows"
        row-key="id"
        embed
      >
        <template #cell-channel="{ row }">
          <StatusBadge :label="String(row.channel)" variant="neutral" />
        </template>
        <template #cell-status="{ row }">
          <StatusBadge :label="String(row.status)" :variant="statusVariant(String(row.status))" />
        </template>
      </DataTable>
    </SurfaceCard>
  </div>
</template>
