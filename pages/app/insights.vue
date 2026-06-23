<script setup lang="ts">
import { Sparkles } from "lucide-vue-next";
import type {
  AnomalyData,
  CampaignBreakdownData,
  CrossPlatformData,
  TrendData,
} from "~/types/insights";

useHead({ title: "Insights — Solvomo" });

function trendDays(base: number, lift: number) {
  return Array.from({ length: 14 }, (_, i) => ({
    date: `2026-06-${String(i + 9).padStart(2, "0")}`,
    current: Math.round(base + lift * i + Math.sin(i) * (base * 0.05)),
    previous: Math.round(base * 0.9 + lift * 0.7 * i),
  }));
}

const trendData: TrendData = {
  kind: "trend_indicator",
  metric: "roas",
  label: "Instagram Reels ROAS",
  current_total: 41200,
  previous_total: 36800,
  delta_pct: 12,
  days: trendDays(2600, 60),
};

const anomalyData: AnomalyData = {
  kind: "anomaly_highlight",
  connection_slug: "meta_ads",
  metric: "cost_per_acquisition",
  label: "cost_per_acquisition",
  anomaly_date: "2026-06-19",
  anomaly_value: 58.4,
  baseline_value: 41.2,
  magnitude_pct: 18,
};

const crossPlatformData: CrossPlatformData = {
  kind: "cross_platform_comparison",
  metric: "return_on_ad_spend",
  items: [
    { connection_slug: "instagram", label: "instagram", metric: "roas", value: 4.7, is_winner: true },
    { connection_slug: "meta_ads", label: "meta_ads", metric: "roas", value: 3.8, is_winner: false },
    { connection_slug: "google_ads", label: "google_ads", metric: "roas", value: 3.1, is_winner: false },
    { connection_slug: "tiktok", label: "tiktok", metric: "roas", value: 2.4, is_winner: false },
  ],
};

const campaignData: CampaignBreakdownData = {
  kind: "campaign_breakdown",
  connection_slug: "meta_ads",
  metrics: ["roas", "spend", "conversions"],
  rows: [
    { id: "r1", name: "Summer Sale — Prospecting", metrics: { roas: 4.3, spend: 12400, conversions: 312 }, vs_average: { roas: 18, spend: 22, conversions: 14 } },
    { id: "r2", name: "Retargeting — Cart", metrics: { roas: 4.7, spend: 6100, conversions: 198 }, vs_average: { roas: 24, spend: -8, conversions: 6 } },
    { id: "r3", name: "Lookalike 2% — Reels", metrics: { roas: 3.2, spend: 9800, conversions: 164 }, vs_average: { roas: -6, spend: 5, conversions: -2 } },
    { id: "r4", name: "Cold Prospecting — Broad", metrics: { roas: 2.6, spend: 11700, conversions: 121 }, vs_average: { roas: -22, spend: 18, conversions: -16 } },
  ],
};
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Insights"
      description="Grounded findings detected across your connected data."
      dense
      metadata-tight
      hide-context
    />

    <SurfaceCard variant="product" padding="md">
      <div class="flex items-start gap-3">
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[rgba(91,123,225,0.1)] text-[rgba(55,88,190,0.95)]">
          <Sparkles class="h-5 w-5" :stroke-width="1.9" />
        </div>
        <div class="min-w-0">
          <p class="text-[15px] font-semibold text-black">4 insights from the last 14 days</p>
          <p class="mt-1 text-[13px] leading-relaxed text-black/55">
            Generated from Meta Ads, Google Ads, Instagram, and GA4. Each card cites the connection, metric, and date range it used.
          </p>
        </div>
      </div>
    </SurfaceCard>

    <div class="grid gap-4 lg:grid-cols-2">
      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <p class="sv-card-title mb-3">{{ "Instagram Reels are pulling ahead" }}</p>
        <InsightTrendWidget
          display_title="Instagram Reels ROAS"
          headline="Reels ROAS up 12% over 14 days"
          narrative="Reels placements outperformed feed by 1.4x ROAS, driven by the new UGC creative set."
          insight_kind="opportunity"
          severity="medium"
          :indicators="[
            { label: 'ROAS +12%', direction: 'up', is_positive: true },
            { label: 'CPM -6%', direction: 'down', is_positive: true },
          ]"
          :data="trendData"
        />
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <p class="sv-card-title mb-3">Prospecting CAC anomaly</p>
        <InsightAnomalyWidget
          display_title="Meta prospecting CAC"
          headline="CAC spiked 18% on Jun 19"
          narrative="Cost per acquisition on Meta prospecting jumped as frequency climbed past 3.2 on the broad audience."
          insight_kind="risk"
          severity="high"
          :indicators="[
            { label: 'Frequency 3.2', direction: 'up', is_positive: false },
            { label: 'CAC +18%', direction: 'up', is_positive: false },
          ]"
          :data="anomalyData"
        />
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <p class="sv-card-title mb-3">ROAS by platform</p>
        <InsightCrossPlatformWidget
          display_title="ROAS by platform"
          headline="Instagram leads on blended ROAS"
          narrative="Instagram is the strongest channel this period; TikTok is lagging and may need creative iteration."
          insight_kind="neutral"
          severity="low"
          :indicators="[]"
          :data="crossPlatformData"
        />
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <p class="sv-card-title mb-3">Meta Ads campaign breakdown</p>
        <InsightCampaignBreakdownWidget
          display_title="Meta Ads campaigns"
          headline="Retargeting outperforms the account average"
          narrative="Cart retargeting beats the account ROAS average by 24%, while broad prospecting drags 22% below."
          insight_kind="opportunity"
          severity="medium"
          :indicators="[]"
          :data="campaignData"
        />
      </SurfaceCard>
    </div>
  </div>
</template>
