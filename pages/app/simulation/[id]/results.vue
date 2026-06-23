<script setup lang="ts">
import { ArrowLeft, BarChart3, Brain, Database, Layers, Sparkles } from "lucide-vue-next";

useHead({ title: "Simulation results — Solvomo" });

const sections = [
  { id: "summary", label: "Summary", icon: Sparkles },
  { id: "forecast", label: "Forecast", icon: BarChart3 },
  { id: "reasoning", label: "Reasoning", icon: Brain },
  { id: "evidence", label: "Evidence", icon: Database },
  { id: "coverage", label: "Source coverage", icon: Layers },
];
const active = ref("summary");

const summaryMetrics = [
  { title: "Forecast ROAS", value: "3.6x", delta: "+0.4x vs target", helper: "Blended, 14-day", tone: "success" as const },
  { title: "Est. Conversions", value: "1,240", delta: "+8% vs baseline", helper: "Across variants", tone: "info" as const },
  { title: "Est. CAC", value: "$44.10", delta: "Within target", helper: "Blended", tone: "neutral" as const },
  { title: "Confidence", value: "82%", delta: "High", helper: "Based on 6 sources", tone: "success" as const },
];

const forecastLabels = ["Day 1", "Day 3", "Day 5", "Day 7", "Day 9", "Day 11", "Day 14"];
const forecastSeries = [
  { label: "Forecast spend", color: "product" as const, values: [100, 105, 110, 112, 118, 122, 130] },
  { label: "Forecast revenue", color: "depth" as const, values: [320, 360, 392, 410, 448, 472, 520] },
];

const reasoning = [
  { driver: "Creative fit", detail: "Reels format matches the strongest historical placement for this audience (1.4x ROAS vs feed).", weight: "High" },
  { driver: "Offer strength", detail: "30% limited-time discount benchmarks above category median for apparel promotions.", weight: "High" },
  { driver: "Audience saturation", detail: "Broad audience frequency is projected to stay under 3.0 across the 14-day window.", weight: "Medium" },
  { driver: "Budget sufficiency", detail: "$1,400 total budget is sufficient to exit the learning phase for 1 of 2 variants.", weight: "Medium" },
];

const evidenceColumns = [
  { key: "metric", label: "Metric" },
  { key: "source", label: "Source" },
  { key: "window", label: "Window" },
  { key: "value", label: "Observed", class: "tabular-nums" },
];
const evidenceRows = [
  { id: "e1", metric: "Reels ROAS", source: "Meta Ads", window: "Last 14 days", value: "4.7x" },
  { id: "e2", metric: "Feed ROAS", source: "Meta Ads", window: "Last 14 days", value: "3.3x" },
  { id: "e3", metric: "Avg. frequency", source: "Meta Ads", window: "Last 14 days", value: "2.8" },
  { id: "e4", metric: "Site conv. rate", source: "GA4", window: "Last 30 days", value: "2.4%" },
  { id: "e5", metric: "AOV", source: "Shopify", window: "Last 30 days", value: "$86.40" },
];

const coverage = [
  { name: "Meta Ads", status: "Complete", note: "Campaign + creative metrics, 14-day window" },
  { name: "Google Ads", status: "Complete", note: "Search + shopping spend and conversions" },
  { name: "GA4", status: "Complete", note: "Site sessions and conversion rate" },
  { name: "Shopify", status: "Complete", note: "Orders, AOV, returning customer rate" },
  { name: "Instagram", status: "Partial", note: "Organic reach only — no paid breakdown" },
  { name: "TikTok Ads", status: "Missing", note: "Not connected for this brand" },
];

function coverageVariant(status: string) {
  if (status === "Complete") return "success" as const;
  if (status === "Partial") return "warning" as const;
  return "danger" as const;
}
function forecastFormatter(value: number) {
  return `$${value}`;
}
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Summer Sale Campaign"
      description="Forecast results · Overall Forecast · ran just now"
      dense
      metadata-tight
      hide-context
    >
      <template #actions>
        <NuxtLink to="/app/simulation" class="app-button button-secondary text-sm">
          <ArrowLeft class="h-4 w-4" :stroke-width="1.9" />
          Back to builder
        </NuxtLink>
        <NuxtLink to="/app/evolve" class="app-button button-primary text-sm">Evolve this campaign</NuxtLink>
      </template>
    </PageHeader>

    <div class="grid gap-5 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
      <SurfaceCard variant="soft" padding="sm" class="border border-black/[0.06] lg:sticky lg:top-4">
        <nav class="space-y-1">
          <button
            v-for="section in sections"
            :key="section.id"
            type="button"
            class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[14px] font-semibold transition-colors"
            :class="active === section.id ? 'bg-[rgba(91,123,225,0.08)] text-[rgba(55,88,190,0.95)]' : 'text-black/60 hover:bg-black/[0.03] hover:text-black'"
            @click="active = section.id"
          >
            <component :is="section.icon" class="h-4 w-4 shrink-0" :stroke-width="1.9" />
            {{ section.label }}
          </button>
        </nav>
      </SurfaceCard>

      <div class="min-w-0 space-y-5">
        <template v-if="active === 'summary'">
          <section class="grid grid-cols-12 gap-3 lg:gap-4">
            <AnalyticsMetricCard
              v-for="item in summaryMetrics"
              :key="item.title"
              class="col-span-12 sm:col-span-6"
              :title="item.title"
              :value="item.value"
              :delta="item.delta"
              :helper="item.helper"
              :tone="item.tone"
              dense
            />
          </section>
          <SurfaceCard variant="product" padding="md">
            <p class="sv-section-title">Headline</p>
            <p class="mt-2 text-[18px] font-semibold tracking-[-0.02em] text-black">
              This campaign is forecast to beat its ROAS target by 0.4x.
            </p>
            <p class="mt-2 text-[14px] leading-relaxed text-black/60">
              The Reels variant is the primary driver. Shifting an additional 20% of budget toward Reels could lift blended ROAS to an estimated 3.9x while keeping CAC within target.
            </p>
          </SurfaceCard>
        </template>

        <template v-else-if="active === 'forecast'">
          <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
            <div class="flex items-center justify-between gap-3">
              <h3 class="sv-card-title">14-day forecast</h3>
              <StatusBadge label="Projected" variant="info" />
            </div>
            <div class="mt-4 border-t border-black/[0.06] pt-4">
              <AnalyticsLineChart :labels="forecastLabels" :series="forecastSeries" :value-formatter="forecastFormatter" variant="area" />
            </div>
          </SurfaceCard>
        </template>

        <template v-else-if="active === 'reasoning'">
          <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
            <h3 class="sv-card-title">Why this forecast</h3>
            <div class="mt-4 space-y-3 border-t border-black/[0.06] pt-4">
              <div v-for="r in reasoning" :key="r.driver" class="rounded-xl border border-black/[0.06] bg-black/[0.015] px-4 py-3.5">
                <div class="flex items-center justify-between gap-3">
                  <p class="text-[14px] font-semibold text-black">{{ r.driver }}</p>
                  <StatusBadge :label="r.weight" :variant="r.weight === 'High' ? 'success' : 'neutral'" />
                </div>
                <p class="mt-1.5 text-[13px] leading-relaxed text-black/60">{{ r.detail }}</p>
              </div>
            </div>
          </SurfaceCard>
        </template>

        <template v-else-if="active === 'evidence'">
          <SurfaceCard variant="frame" padding="none" class="border border-black/[0.06] overflow-hidden">
            <div class="p-6 sm:p-7">
              <h3 class="sv-card-title">Observed evidence</h3>
              <p class="mt-0.5 text-[13px] text-black/50">Every forecast input is traceable to a real source row.</p>
            </div>
            <DataTable :columns="evidenceColumns" :rows="evidenceRows" row-key="id" embed>
              <template #cell-source="{ row }">
                <StatusBadge :label="String(row.source)" variant="neutral" />
              </template>
            </DataTable>
          </SurfaceCard>
        </template>

        <template v-else>
          <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
            <h3 class="sv-card-title">Source coverage</h3>
            <div class="mt-4 space-y-2.5 border-t border-black/[0.06] pt-4">
              <div
                v-for="src in coverage"
                :key="src.name"
                class="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] px-4 py-3"
              >
                <div class="min-w-0">
                  <p class="text-[14px] font-semibold text-black">{{ src.name }}</p>
                  <p class="mt-0.5 text-[12px] text-black/50">{{ src.note }}</p>
                </div>
                <StatusBadge :label="src.status" :variant="coverageVariant(src.status)" />
              </div>
            </div>
          </SurfaceCard>
        </template>
      </div>
    </div>
  </div>
</template>
