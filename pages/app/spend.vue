<script setup lang="ts">
import { CalendarRange, Download } from "lucide-vue-next";

useHead({ title: "Spend — Solvomo" });

const ALL_SCOPE = "All";
const selectedRange = ref("Last 30 days");
const selectedChannel = ref(ALL_SCOPE);
const compareEnabled = ref(true);

const channels = [ALL_SCOPE, "Meta Ads", "Google Ads", "Instagram"];

const metadataItems = computed(() => [
  { label: "Period", value: selectedRange.value },
  { label: "Compared", value: compareEnabled.value ? "vs previous 30 days" : "Off" },
  { label: "Campaigns in view", value: "12" },
  { label: "Connections", value: "4" },
]);

const trend = [32, 38, 36, 44, 50, 47, 55, 52, 60, 58];
const kpis = [
  { title: "Total Spend", value: "$48.2K", delta: "+6.4%", helper: "Paid + tracked", tone: "info" as const, trend, col: "col-span-12 sm:col-span-6 xl:col-span-4" },
  { title: "Daily Avg", value: "$1,607", delta: "—", helper: "30-day avg", tone: "neutral" as const, trend, col: "col-span-12 sm:col-span-6 xl:col-span-4" },
  { title: "Budget Pacing", value: "96.4%", delta: "Within plan", helper: "Actual vs budget", tone: "success" as const, trend, col: "col-span-12 sm:col-span-6 xl:col-span-4" },
  { title: "CAC", value: "$41.20", delta: "—", helper: "Blended", tone: "neutral" as const, trend, col: "col-span-12 sm:col-span-6 xl:col-span-6" },
  { title: "Blended ROAS", value: "3.8x", delta: "+0.3x", helper: "Revenue / spend", tone: "success" as const, trend, col: "col-span-12 sm:col-span-6 xl:col-span-6" },
];

const budgetSplitRows = [
  { label: "Meta Ads", spend: "$24.6K", widthPct: 51 },
  { label: "Google Ads", spend: "$13.2K", widthPct: 27 },
  { label: "Instagram", spend: "$10.4K", widthPct: 22 },
];

const objectiveRows = [
  { label: "Conversions", spend: "$28.4K", revenue: "$118.2K", roas: "4.2x", widthPct: 100 },
  { label: "Traffic", spend: "$12.1K", revenue: "$38.6K", roas: "3.2x", widthPct: 43 },
  { label: "Awareness", spend: "$7.7K", revenue: "$27.8K", roas: "3.6x", widthPct: 27 },
];

const pacingColumns = [
  { key: "campaign", label: "Campaign" },
  { key: "channel", label: "Channel" },
  { key: "budget", label: "Budget" },
  { key: "actual", label: "Actual" },
  { key: "pace", label: "Pace" },
  { key: "alert", label: "Alert" },
];
const pacingRows = [
  { id: "p1", campaign: "Summer Sale — Prospecting", channel: "Meta Ads", budget: "$14.0K", actual: "$12.4K", pace: "89%", alert: "On track" },
  { id: "p2", campaign: "Brand Search", channel: "Google Ads", budget: "$8.0K", actual: "$8.2K", pace: "102%", alert: "Over plan" },
  { id: "p3", campaign: "Retargeting — Cart", channel: "Meta Ads", budget: "$6.5K", actual: "$6.1K", pace: "94%", alert: "On track" },
  { id: "p4", campaign: "Lookalike 2% — Reels", channel: "Instagram", budget: "$10.0K", actual: "$9.8K", pace: "98%", alert: "On track" },
];

function statusVariant(label: string) {
  if (label === "On track") return "success" as const;
  if (label === "Over plan") return "warning" as const;
  return "neutral" as const;
}
function channelVariant() {
  return "neutral" as const;
}
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Spend"
      description="Paid spend from connected ad platforms."
      dense
      metadata-tight
      hide-context
    >
      <template #actions>
        <NuxtLink to="/app/simulation" class="app-button button-primary text-sm">Use budget in simulation</NuxtLink>
      </template>
    </PageHeader>

    <FilterBar compact>
      <div class="flex min-w-0 flex-col gap-1.5">
        <span class="sv-section-title">Period</span>
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="option in ['Last 8 weeks', 'Last 30 days', 'Quarter to date']"
            :key="option"
            type="button"
            class="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition"
            :class="selectedRange === option ? 'border-black bg-black text-white' : 'border-black/10 bg-white text-black/60'"
            @click="selectedRange = option"
          >
            <CalendarRange class="h-4 w-4 shrink-0" :class="selectedRange === option ? 'text-white/70' : 'text-black/55'" :stroke-width="1.9" />
            {{ option }}
          </button>
        </div>
      </div>
      <div class="flex flex-col gap-1.5">
        <label for="spend-channel" class="sv-section-title">Channel</label>
        <select id="spend-channel" v-model="selectedChannel" class="app-control min-w-[12rem]">
          <option v-for="option in channels" :key="option" :value="option">{{ option === ALL_SCOPE ? "All channels" : option }}</option>
        </select>
      </div>
      <div class="inline-flex min-h-[3rem] items-center gap-2.5 rounded-[var(--sv-radius-control)] border border-[var(--sv-line)] bg-white px-3.5 text-sm font-semibold text-black/85 shadow-[0_10px_24px_-26px_rgba(15,23,42,0.18)]">
        <span class="text-[13px] font-semibold text-black/72">Compare</span>
        <button
          type="button"
          role="switch"
          :aria-checked="compareEnabled"
          :class="compareEnabled ? 'bg-[rgba(91,123,225,0.95)]' : 'bg-black/15'"
          class="relative h-7 w-11 shrink-0 rounded-full transition-colors duration-200"
          @click="compareEnabled = !compareEnabled"
        >
          <span class="absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-200" :class="compareEnabled ? 'translate-x-[1.125rem]' : 'translate-x-0'" aria-hidden="true" />
        </button>
      </div>
      <button type="button" disabled class="inline-flex min-h-[3rem] shrink-0 cursor-not-allowed items-center gap-2 rounded-[var(--sv-radius-control)] border border-[var(--sv-line)] bg-white px-3.5 text-sm font-semibold text-black/40 opacity-60">
        <Download class="h-4 w-4" :stroke-width="1.9" />
        Export
      </button>
    </FilterBar>

    <SurfaceCard variant="soft" padding="sm" class="border border-black/[0.05]">
      <AnalyticsMetadataStrip :items="metadataItems" />
    </SurfaceCard>

    <section class="grid grid-cols-12 content-start items-start gap-3 lg:gap-4">
      <AnalyticsMetricCard
        v-for="item in kpis"
        :key="item.title"
        :class="item.col"
        :title="item.title"
        :value="item.value"
        :delta="item.delta"
        :helper="item.helper"
        :tone="item.tone"
        :trend="item.trend"
        dense
      />

      <SurfaceCard variant="frame" padding="sm" class="col-span-12 min-h-0 lg:col-span-6">
        <div class="mb-3"><h3 class="sv-card-title">Spend by connection</h3></div>
        <div class="border-t border-black/[0.06] pt-3">
          <div class="space-y-4">
            <div class="flex h-4 w-full overflow-hidden rounded-full bg-black/[0.05]">
              <div v-for="row in budgetSplitRows" :key="row.label" class="min-h-[1rem] flex-shrink-0 bg-black/35" :style="{ width: `${row.widthPct}%` }" />
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div v-for="row in budgetSplitRows" :key="`${row.label}-split`" class="sv-card-inset flex items-center justify-between gap-3 rounded-[1rem] px-4 py-3">
                <span class="truncate text-[14px] font-medium text-black/72">{{ row.label }}</span>
                <div class="text-right text-[14px] font-semibold text-black">{{ row.spend }}</div>
              </div>
            </div>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="sm" class="col-span-12 min-h-0 lg:col-span-6">
        <div class="mb-3"><h3 class="sv-card-title">Spend by goal</h3></div>
        <div class="border-t border-black/[0.06] pt-3">
          <div class="space-y-3">
            <div v-for="row in objectiveRows" :key="row.label" class="sv-card-inset rounded-[1.25rem] px-4 py-4">
              <div class="flex items-start justify-between gap-4">
                <div class="min-w-0">
                  <p class="text-[15px] font-semibold tracking-[-0.02em] text-black">{{ row.label }}</p>
                  <p class="mt-1 text-[13px] text-black/54">{{ row.revenue }} revenue</p>
                </div>
                <div class="text-right">
                  <p class="text-[15px] font-semibold text-black">{{ row.spend }}</p>
                  <p class="mt-1 text-[12px] text-black/46">{{ row.roas }} ROAS</p>
                </div>
              </div>
              <div class="mt-3 h-2.5 overflow-hidden rounded-full bg-black/[0.05]">
                <div class="h-full rounded-full bg-[linear-gradient(90deg,rgba(95,199,212,0.96),rgba(91,123,225,0.92))]" :style="{ width: `${Math.max(10, row.widthPct)}%` }" />
              </div>
            </div>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="sm" class="col-span-12">
        <div class="mb-3"><h3 class="sv-card-title">Budget detail</h3></div>
        <DataTable :columns="pacingColumns" :rows="pacingRows" row-key="id" embed>
          <template #cell-channel="{ row }">
            <StatusBadge :label="String(row.channel)" :variant="channelVariant()" />
          </template>
          <template #cell-alert="{ row }">
            <StatusBadge :label="String(row.alert)" :variant="statusVariant(String(row.alert))" />
          </template>
        </DataTable>
      </SurfaceCard>
    </section>
  </div>
</template>
