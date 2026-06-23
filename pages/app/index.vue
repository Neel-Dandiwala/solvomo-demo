<script setup lang="ts">
import {
  ArrowRight,
  BarChart3,
  Circle,
  ExternalLink,
  Gauge,
  HardDrive,
  Wallet,
  Zap,
} from "lucide-vue-next";

useHead({ title: "Overview — Solvomo" });

const creditDisplay = { used: "4,820", maximum: "10,000" };
const connectionsDisplay = { created: "6", maximum: "15" };
const storageDisplay = { used: "1.8 GB", maximum: "10 GB" };

const creditTags = [
  { label: "Simulations", count: "2,140" },
  { label: "Insights", count: "1,560" },
  { label: "Asset analysis", count: "1,120" },
];
const connectionTags = [
  { label: "Meta Ads", count: "2" },
  { label: "Google Ads", count: "1" },
  { label: "GA4", count: "1" },
];
const storageTags = [
  { label: "summer_launch_v3.mp4", count: "412 MB" },
  { label: "creative_pack_q2.zip", count: "286 MB" },
];

const creditChartLabels = ["Jun 1", "", "", "", "", "", "Jun 8", "", "", "", "", "", "Jun 15", "", "", "", "", "", "Jun 22", "", "", "", "", "", "Jun 29", "", "", "", "", "Jun 30"];
const creditChartSeries = [
  {
    label: "Credits used",
    color: "depth" as const,
    values: [120, 145, 132, 168, 190, 174, 210, 188, 205, 240, 232, 268, 255, 290, 312, 298, 330, 318, 352, 340, 372, 360, 398, 384, 420, 410, 446, 432, 470, 488],
  },
];

const recommendedAction = {
  label: "Meta Ads · Prospecting CAC rose 18% week-over-week — review before scaling.",
  to: "/app/insights",
  cta: "Review insight",
};

const recentSimulations = [
  { id: "sim-1", name: "Summer Sale — Creative Refresh", platform: "Instagram" },
  { id: "sim-2", name: "Retargeting Budget Reallocation", platform: "Meta Ads" },
  { id: "sim-3", name: "New Audience — Lookalike 2%", platform: "Facebook" },
];

const recentDashboards = [
  { id: "dash-1", name: "Blended Performance", to: "/app/dashboards" },
  { id: "dash-2", name: "Paid Social Overview", to: "/app/dashboards" },
  { id: "dash-3", name: "Acquisition Funnel", to: "/app/dashboards" },
];

const recentInsights = [
  {
    id: "ins-1",
    title: "ROAS up 12% on Instagram Reels",
    summary: "Reels placements outperformed feed by 1.4x ROAS over the last 14 days, driven by the new UGC creative set.",
    to: "/app/insights",
  },
  {
    id: "ins-2",
    title: "Prospecting CAC creeping up",
    summary: "Cost per acquisition on Meta prospecting rose 18% week-over-week as frequency climbed past 3.2.",
    to: "/app/insights",
  },
];

const quickPerformance = [
  { label: "Spend", value: "$48.2K" },
  { label: "Revenue", value: "$184.6K" },
  { label: "ROI", value: "3.8x" },
  { label: "CAC", value: "$41.20" },
];

const setupItems = [
  { id: "audience", label: "Add a lookalike audience to expand prospecting reach.", to: "/app/assets/audience", cta: "Add audience" },
  { id: "budget", label: "Set a Q3 budget to improve simulation accuracy.", to: "/app/spend", cta: "Add budget" },
];

const budgetHealth = { label: "Budget on track", detail: "Planned spend is configured for this brand.", tone: "ok" as const };

function formatCreditTick(value: number) {
  return value.toLocaleString();
}
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Overview"
      description="Workspace usage, connections, and credit activity."
      dense
      metadata-tight
      hide-context
    />

    <div class="grid gap-4 lg:grid-cols-3">
      <SurfaceCard variant="soft" padding="md" class="border border-black/[0.06]">
        <div class="flex items-start justify-between gap-3">
          <p class="sv-section-title">Credits</p>
          <NuxtLink to="/app/settings" class="text-black/35 hover:text-black/60" aria-label="Billing settings">
            <ExternalLink class="h-4 w-4" :stroke-width="1.9" />
          </NuxtLink>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p class="text-[12px] font-medium text-black/45">Used</p>
            <p class="mt-1 text-[1.75rem] font-semibold tracking-[-0.04em] text-black">{{ creditDisplay.used }}</p>
          </div>
          <div>
            <p class="text-[12px] font-medium text-black/45">Plan maximum</p>
            <p class="mt-1 text-[1.75rem] font-semibold tracking-[-0.04em] text-black">{{ creditDisplay.maximum }}</p>
          </div>
        </div>
        <div class="mt-5 border-t border-black/[0.06] pt-4">
          <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-black/40">Top usage categories</p>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="tag in creditTags"
              :key="tag.label"
              class="inline-flex items-center gap-1.5 rounded-full border border-[rgba(91,123,225,0.28)] bg-[rgba(91,123,225,0.06)] px-2.5 py-1 text-[12px] font-medium text-[rgba(55,88,190,0.95)]"
            >
              {{ tag.label }}: {{ tag.count }}
            </span>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard variant="soft" padding="md" class="border border-black/[0.06]">
        <div class="flex items-start justify-between gap-3">
          <p class="sv-section-title">Connections</p>
          <NuxtLink to="/app/connections" class="text-black/35 hover:text-black/60" aria-label="Connections">
            <ExternalLink class="h-4 w-4" :stroke-width="1.9" />
          </NuxtLink>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p class="text-[12px] font-medium text-black/45">Created</p>
            <p class="mt-1 text-[1.75rem] font-semibold tracking-[-0.04em] text-black">{{ connectionsDisplay.created }}</p>
          </div>
          <div>
            <p class="text-[12px] font-medium text-black/45">Plan maximum</p>
            <p class="mt-1 text-[1.75rem] font-semibold tracking-[-0.04em] text-black">{{ connectionsDisplay.maximum }}</p>
          </div>
        </div>
        <div class="mt-5 border-t border-black/[0.06] pt-4">
          <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-black/40">Top integration types</p>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="tag in connectionTags"
              :key="tag.label"
              class="inline-flex items-center gap-1.5 rounded-full border border-[rgba(91,123,225,0.28)] bg-[rgba(91,123,225,0.06)] px-2.5 py-1 text-[12px] font-medium text-[rgba(55,88,190,0.95)]"
            >
              {{ tag.label }}: {{ tag.count }}
            </span>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard variant="soft" padding="md" class="border border-black/[0.06]">
        <div class="flex items-start justify-between gap-3">
          <p class="sv-section-title">Storage</p>
          <HardDrive class="h-4 w-4 text-black/35" :stroke-width="1.9" />
        </div>
        <div class="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p class="text-[12px] font-medium text-black/45">Used</p>
            <p class="mt-1 text-[1.75rem] font-semibold tracking-[-0.04em] text-black">{{ storageDisplay.used }}</p>
          </div>
          <div>
            <p class="text-[12px] font-medium text-black/45">Plan maximum</p>
            <p class="mt-1 text-[1.75rem] font-semibold tracking-[-0.04em] text-black">{{ storageDisplay.maximum }}</p>
          </div>
        </div>
        <div class="mt-5 border-t border-black/[0.06] pt-4">
          <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-black/40">Largest files</p>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="tag in storageTags"
              :key="tag.label"
              class="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[rgba(91,123,225,0.28)] bg-[rgba(91,123,225,0.06)] px-2.5 py-1 text-[12px] font-medium text-[rgba(55,88,190,0.95)]"
            >
              <span class="truncate">{{ tag.label }}</span>: {{ tag.count }}
            </span>
          </div>
        </div>
      </SurfaceCard>
    </div>

    <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-[15px] font-semibold text-black">Statistics</p>
          <p class="mt-0.5 text-[13px] text-black/50">Credit usage over the last 30 days</p>
        </div>
        <span class="inline-flex items-center rounded-full border border-black/10 bg-black/[0.02] px-3 py-1.5 text-[12px] font-semibold text-black/55">
          Credit usage
        </span>
      </div>
      <div class="mt-5">
        <AnalyticsLineChart
          :labels="creditChartLabels"
          :series="creditChartSeries"
          :value-formatter="formatCreditTick"
          variant="line"
          compact
        />
      </div>
    </SurfaceCard>

    <SurfaceCard variant="soft" padding="md" class="border border-[rgba(91,123,225,0.15)] bg-[rgba(91,123,225,0.04)]">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="sv-section-title">Recommended next action</p>
          <p class="mt-2 text-[15px] font-semibold text-black">{{ recommendedAction.label }}</p>
        </div>
        <NuxtLink :to="recommendedAction.to" class="app-button button-primary text-sm">
          {{ recommendedAction.cta }}
          <ArrowRight class="h-4 w-4" :stroke-width="2" />
        </NuxtLink>
      </div>
    </SurfaceCard>

    <div class="grid gap-4 lg:grid-cols-2">
      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <div class="flex items-center justify-between gap-3">
          <p class="text-[15px] font-semibold text-black">Recent simulations</p>
          <NuxtLink to="/app/simulation" class="text-[12px] font-semibold text-black/50 hover:text-black">View all</NuxtLink>
        </div>
        <ul class="mt-4 space-y-3">
          <li v-for="sim in recentSimulations" :key="sim.id">
            <NuxtLink
              to="/app/evolve"
              class="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] px-3 py-2.5 hover:bg-black/[0.02]"
            >
              <span class="min-w-0">
                <span class="block truncate text-[14px] font-semibold text-black">{{ sim.name }}</span>
                <span class="text-[12px] text-black/45">{{ sim.platform }}</span>
              </span>
              <Gauge class="h-4 w-4 shrink-0 text-black/35" :stroke-width="1.9" />
            </NuxtLink>
          </li>
        </ul>
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <div class="flex items-center justify-between gap-3">
          <p class="text-[15px] font-semibold text-black">Recent dashboards</p>
          <NuxtLink to="/app/dashboards" class="text-[12px] font-semibold text-black/50 hover:text-black">View all</NuxtLink>
        </div>
        <ul class="mt-4 space-y-3">
          <li v-for="dash in recentDashboards" :key="dash.id">
            <NuxtLink
              :to="dash.to"
              class="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] px-3 py-2.5 hover:bg-black/[0.02]"
            >
              <span class="block truncate text-[14px] font-semibold text-black">{{ dash.name }}</span>
              <BarChart3 class="h-4 w-4 shrink-0 text-black/35" :stroke-width="1.9" />
            </NuxtLink>
          </li>
        </ul>
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <div class="flex items-center justify-between gap-3">
          <p class="text-[15px] font-semibold text-black">Recent insights</p>
          <NuxtLink to="/app/insights" class="text-[12px] font-semibold text-black/50 hover:text-black">View all</NuxtLink>
        </div>
        <ul class="mt-4 space-y-3">
          <li v-for="ins in recentInsights" :key="ins.id">
            <NuxtLink :to="ins.to" class="block rounded-xl border border-black/[0.06] px-3 py-2.5 hover:bg-black/[0.02]">
              <span class="block text-[14px] font-semibold text-black">{{ ins.title }}</span>
              <span class="mt-1 block text-[12px] text-black/50 line-clamp-2">{{ ins.summary }}</span>
            </NuxtLink>
          </li>
        </ul>
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <p class="text-[15px] font-semibold text-black">Quick performance summary</p>
        <div class="mt-4 grid grid-cols-2 gap-3">
          <div
            v-for="metric in quickPerformance"
            :key="metric.label"
            class="rounded-xl border border-black/[0.06] bg-black/[0.02] px-3 py-3"
          >
            <p class="sv-section-title">{{ metric.label }}</p>
            <p class="mt-2 text-[18px] font-semibold tracking-[-0.02em] text-black">{{ metric.value }}</p>
          </div>
        </div>
      </SurfaceCard>
    </div>

    <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.38fr)]">
      <SurfaceCard variant="soft" padding="md" class="border border-black/[0.06]">
        <p class="text-[15px] font-semibold text-black">Setup checklist</p>
        <ul class="mt-4 space-y-3">
          <li
            v-for="item in setupItems"
            :key="item.id"
            class="flex items-start gap-3 rounded-xl border border-black/[0.06] px-3 py-3"
          >
            <Circle class="mt-0.5 h-4 w-4 shrink-0 text-amber-600" :stroke-width="2" />
            <div class="min-w-0 flex-1">
              <p class="text-[14px] font-medium text-black">{{ item.label }}</p>
              <NuxtLink :to="item.to" class="mt-1 inline-flex text-[12px] font-semibold text-[rgba(91,123,225,0.95)]">
                {{ item.cta }}
              </NuxtLink>
            </div>
          </li>
        </ul>
      </SurfaceCard>

      <SurfaceCard variant="soft" padding="md" class="border border-black/[0.06]">
        <div class="flex items-center gap-2">
          <Wallet class="h-4 w-4 text-black/45" :stroke-width="1.9" />
          <p class="text-[15px] font-semibold text-black">Budget health</p>
        </div>
        <p class="mt-3 text-[14px] font-semibold text-black">{{ budgetHealth.label }}</p>
        <p class="mt-1 text-[12px] text-black/55">{{ budgetHealth.detail }}</p>
        <NuxtLink to="/app/spend" class="app-button button-secondary mt-5 w-full text-sm">
          Manage in Spend
          <Zap class="h-4 w-4" :stroke-width="2" />
        </NuxtLink>
      </SurfaceCard>
    </div>
  </div>
</template>
