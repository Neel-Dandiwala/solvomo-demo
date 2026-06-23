<script setup lang="ts">
import { ArrowRight, Check, Sparkles } from "lucide-vue-next";

useHead({ title: "Evolve — Solvomo" });

const current = {
  name: "Summer Sale Campaign",
  roas: "3.6x",
  cac: "$44.10",
  budget: "$1,400",
};
const proposed = {
  name: "Summer Sale Campaign — Evolved",
  roas: "3.9x",
  cac: "$40.80",
  budget: "$1,400",
};

const changes = [
  { title: "Shift 20% of budget to Reels", detail: "Reels ROAS (4.7x) is well above feed (3.3x). Reallocating budget toward the winning placement lifts blended ROAS.", impact: "+0.3x ROAS" },
  { title: "Tighten broad audience age range", detail: "Narrow from 25–55 to 25–44 where conversion rate is 1.6x higher, reducing wasted spend on low-intent segments.", impact: "-7% CAC" },
  { title: "Pause underpacing cold prospecting", detail: "Cold prospecting — broad is 22% below account-average ROAS. Pausing frees budget for higher-return campaigns.", impact: "+$2.1K efficient spend" },
];
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Evolve"
      description="Turn a simulation into a concrete, reviewable set of campaign changes."
      dense
      metadata-tight
      hide-context
    >
      <template #actions>
        <button type="button" class="app-button button-secondary text-sm">Discard</button>
        <button type="button" class="app-button button-primary text-sm">
          Apply changes
          <ArrowRight class="h-4 w-4" :stroke-width="2" />
        </button>
      </template>
    </PageHeader>

    <div class="grid gap-4 lg:grid-cols-2">
      <SurfaceCard variant="soft" padding="md" class="border border-black/[0.06]">
        <p class="sv-section-title">Current</p>
        <p class="mt-2 text-[16px] font-semibold text-black">{{ current.name }}</p>
        <div class="mt-4 grid grid-cols-3 gap-3">
          <div class="rounded-xl border border-black/[0.06] bg-black/[0.02] px-3 py-3">
            <p class="sv-section-title">ROAS</p>
            <p class="mt-2 text-[18px] font-semibold text-black">{{ current.roas }}</p>
          </div>
          <div class="rounded-xl border border-black/[0.06] bg-black/[0.02] px-3 py-3">
            <p class="sv-section-title">CAC</p>
            <p class="mt-2 text-[18px] font-semibold text-black">{{ current.cac }}</p>
          </div>
          <div class="rounded-xl border border-black/[0.06] bg-black/[0.02] px-3 py-3">
            <p class="sv-section-title">Budget</p>
            <p class="mt-2 text-[18px] font-semibold text-black">{{ current.budget }}</p>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard variant="product" padding="md">
        <div class="flex items-center gap-2">
          <Sparkles class="h-4 w-4 text-[rgba(55,88,190,0.95)]" :stroke-width="1.9" />
          <p class="sv-section-title">Proposed</p>
        </div>
        <p class="mt-2 text-[16px] font-semibold text-black">{{ proposed.name }}</p>
        <div class="mt-4 grid grid-cols-3 gap-3">
          <div class="rounded-xl border border-[rgba(91,123,225,0.18)] bg-[rgba(91,123,225,0.05)] px-3 py-3">
            <p class="sv-section-title">ROAS</p>
            <p class="mt-2 text-[18px] font-semibold text-[rgba(55,88,190,0.95)]">{{ proposed.roas }}</p>
          </div>
          <div class="rounded-xl border border-[rgba(91,123,225,0.18)] bg-[rgba(91,123,225,0.05)] px-3 py-3">
            <p class="sv-section-title">CAC</p>
            <p class="mt-2 text-[18px] font-semibold text-[rgba(55,88,190,0.95)]">{{ proposed.cac }}</p>
          </div>
          <div class="rounded-xl border border-[rgba(91,123,225,0.18)] bg-[rgba(91,123,225,0.05)] px-3 py-3">
            <p class="sv-section-title">Budget</p>
            <p class="mt-2 text-[18px] font-semibold text-[rgba(55,88,190,0.95)]">{{ proposed.budget }}</p>
          </div>
        </div>
      </SurfaceCard>
    </div>

    <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
      <h3 class="sv-card-title">Proposed changes</h3>
      <p class="mt-0.5 text-[13px] text-black/50">Review each change before applying. Nothing is mutated until you confirm.</p>
      <div class="mt-4 space-y-3 border-t border-black/[0.06] pt-4">
        <div v-for="change in changes" :key="change.title" class="flex items-start gap-3 rounded-xl border border-black/[0.06] bg-black/[0.015] px-4 py-4">
          <div class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Check class="h-4 w-4" :stroke-width="2.5" />
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="text-[14px] font-semibold text-black">{{ change.title }}</p>
              <StatusBadge :label="change.impact" variant="success" />
            </div>
            <p class="mt-1.5 text-[13px] leading-relaxed text-black/60">{{ change.detail }}</p>
          </div>
        </div>
      </div>
    </SurfaceCard>
  </div>
</template>
