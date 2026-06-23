<script setup lang="ts">
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  CircleDot,
  Loader2,
  Minus,
  Play,
  Plus,
} from "lucide-vue-next";

useHead({ title: "Simulation — Solvomo" });

const router = useRouter();

const FORMATS = ["IMAGE", "VIDEO", "CAROUSEL", "REELS", "STORY", "TEXT"];
const OBJECT_TYPES = ["ads_ad", "ads_creative", "ads_campaign", "ads_group", "social_post", "social_media"];
const AUDIENCE_REGIONS = ["United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Global"];
const AUDIENCE_TYPES = ["broad", "interest_based", "lookalike", "retargeting"] as const;
const GRANULARITIES = ["day", "week", "month"] as const;
const BID_STRATEGIES = ["LOWEST_COST", "LOWEST_COST_WITH_BID_CAP", "COST_CAP", "BID_CAP", "TARGET_COST"] as const;

const FOCUS_OPTIONS = [
  { tab: "forecast", label: "Overall Forecast", description: "Estimate full-funnel performance using all available inputs." },
  { tab: "creative", label: "Creative Performance", description: "Compare variants by theme, format, and historical signals." },
  { tab: "copy", label: "Copy & CTA", description: "Evaluate copy clarity, CTA alignment, and messaging trends." },
  { tab: "audience", label: "Audience Fit", description: "Assess audience quality, saturation, and brand alignment." },
  { tab: "budget", label: "Budget Sufficiency", description: "Check if your budget can hit the selected performance goals." },
  { tab: "timing", label: "Timing & Seasonality", description: "Analyse timing, holidays, and seasonal impact." },
];

interface VariantForm {
  id: string;
  label: string;
  platform: string;
  object_type: string;
  format: string;
  headline: string;
  primary_text: string;
  call_to_action: string;
}

function emptyVariant(n: number): VariantForm {
  return {
    id: `v${n}`,
    label: `Variant ${String.fromCharCode(64 + n)}`,
    platform: "instagram",
    object_type: "ads_ad",
    format: "",
    headline: "",
    primary_text: "",
    call_to_action: "Learn More",
  };
}

const simName = ref("Summer Sale Campaign");
const forecastDays = ref(14);
const granularity = ref<"day" | "week" | "month">("day");
const startDate = ref(new Date().toISOString().slice(0, 10));
const timezone = ref("America/New_York");

const variants = ref<VariantForm[]>([
  { id: "v1", label: "Variant A", platform: "instagram", object_type: "ads_ad", format: "REELS", headline: "Summer, your way", primary_text: "30% off everything — ends Sunday.", call_to_action: "Shop Now" },
]);
const expandedVariant = ref(0);

function addVariant() {
  variants.value.push(emptyVariant(variants.value.length + 1));
  expandedVariant.value = variants.value.length - 1;
}
function removeVariant(i: number) {
  if (variants.value.length === 1) return;
  variants.value.splice(i, 1);
  expandedVariant.value = Math.min(expandedVariant.value, variants.value.length - 1);
}

const audienceRegion = ref("United States");
const audienceType = ref<(typeof AUDIENCE_TYPES)[number]>("broad");
const audienceMinAge = ref(25);
const audienceMaxAge = ref(55);
const audienceSize = ref(500000);
const interests = ref("Fashion, Shopping, Travel");

const offerProductType = ref("Apparel");
const offerPriceUsd = ref<number | "">(39.99);
const offerDiscount = ref<number | "">(30);
const offerLimitedTime = ref(true);
const offerFreeShipping = ref(false);
const offerValueProp = ref("30% off everything — ends Jun 15");

const dailyBudget = ref(100);
const durationDays = ref(14);
const currency = ref("USD");
const bidStrategy = ref<(typeof BID_STRATEGIES)[number]>("LOWEST_COST");
const targetRoas = ref(2.0);
const targetCpa = ref(50);

const totalBudget = computed(() => Math.round(dailyBudget.value * durationDays.value));
function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

const connections = [
  { id: "c1", label: "Meta Ads", connected: true },
  { id: "c2", label: "Google Ads", connected: true },
  { id: "c3", label: "Instagram", connected: true },
  { id: "c4", label: "TikTok Ads", connected: false },
];

const analysisTab = ref("forecast");

type ReadinessStatus = "ready" | "partial" | "missing" | "warning";
const readiness = computed<Record<string, { status: ReadinessStatus; note: string }>>(() => {
  const hasHeadline = variants.value.some((v) => !!v.headline);
  const hasCta = variants.value.some((v) => !!v.call_to_action);
  const hasFormat = variants.value.some((v) => !!v.format);
  const budgetOk = dailyBudget.value > 0 && durationDays.value > 0;
  const hasOffer = !!offerValueProp.value || !!offerProductType.value;
  return {
    creative: { status: hasFormat ? "ready" : "partial", note: hasFormat ? "" : "Set a format on a variant" },
    copy: { status: hasHeadline && hasCta ? "ready" : "partial", note: hasHeadline ? "" : "Missing headline" },
    audience: { status: audienceRegion.value ? "ready" : "missing", note: audienceRegion.value ? "" : "Set a target region" },
    budget: { status: budgetOk ? "ready" : "missing", note: budgetOk ? "" : "Set daily budget and duration" },
    offer: { status: hasOffer ? "ready" : "partial", note: hasOffer ? "" : "Add a value proposition" },
    timing: { status: startDate.value ? "ready" : "missing", note: startDate.value ? "" : "Set a start date" },
  };
});

const overallReadiness = computed(() => {
  const statuses = Object.values(readiness.value).map((r) => r.status);
  return Math.round((statuses.filter((s) => s === "ready").length * 100) / statuses.length);
});

const running = ref(false);
function runSimulation() {
  if (running.value) return;
  running.value = true;
  window.setTimeout(() => {
    running.value = false;
    void router.push("/app/simulation/demo/results");
  }, 2400);
}
</script>

<template>
  <div class="max-w-full pb-16">
    <Teleport to="body">
      <Transition name="sim-overlay">
        <div v-if="running" class="sim-loading-overlay">
          <div class="sim-loading-card">
            <Loader2 class="h-7 w-7 animate-spin text-[#5B7BE1]" :stroke-width="2.25" />
            <p class="sim-loading-title">Running simulation</p>
            <p class="sim-loading-phase">Scoring creative, audience, and budget…</p>
          </div>
        </div>
      </Transition>
    </Teleport>

    <PageHeader
      title="Simulation Builder"
      description="Build your campaign simulation once. Choose what you want to analyse."
      dense
      hide-context
    >
      <template #actions>
        <span class="text-[12px] font-semibold text-black/40">182 credits left</span>
      </template>
    </PageHeader>

    <div class="mt-4 grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div class="space-y-4">
        <section class="sim-section">
          <div class="sim-section-header">
            <span class="sim-section-number">1</span>
            <div>
              <h2 class="sim-section-title">Simulation Basics</h2>
              <p class="sim-section-sub">Name, forecast window, and schedule</p>
            </div>
          </div>
          <div class="sim-section-body grid gap-3 sm:grid-cols-2">
            <label class="block sm:col-span-2">
              <span class="sim-label">Simulation name</span>
              <input v-model="simName" type="text" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block">
              <span class="sim-label">Forecast days</span>
              <input v-model.number="forecastDays" type="number" min="7" max="90" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block">
              <span class="sim-label">Granularity</span>
              <select v-model="granularity" class="app-control mt-1.5 text-sm">
                <option v-for="g in GRANULARITIES" :key="g" :value="g">{{ g.charAt(0).toUpperCase() + g.slice(1) }}</option>
              </select>
            </label>
            <label class="block">
              <span class="sim-label">Start date</span>
              <input v-model="startDate" type="date" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block">
              <span class="sim-label">Timezone</span>
              <input v-model="timezone" type="text" class="app-control mt-1.5 text-sm" />
            </label>
          </div>
        </section>

        <section class="sim-section">
          <div class="sim-section-header">
            <span class="sim-section-number">2</span>
            <div class="flex-1">
              <h2 class="sim-section-title">Creative Variants</h2>
              <p class="sim-section-sub">Each variant drives creative, copy, placement, and platform analysis</p>
            </div>
            <button type="button" class="app-button button-secondary gap-1.5 px-3 text-[13px]" @click="addVariant">
              <Plus class="h-3.5 w-3.5" :stroke-width="2" />
              Add variant
            </button>
          </div>
          <div class="sim-section-body space-y-3">
            <div v-for="(variant, vi) in variants" :key="variant.id" class="rounded-xl border border-black/[0.07] bg-white">
              <div
                class="flex cursor-pointer items-center gap-3 px-4 py-3"
                role="button"
                tabindex="0"
                @click="expandedVariant = expandedVariant === vi ? -1 : vi"
                @keydown.enter.prevent="expandedVariant = expandedVariant === vi ? -1 : vi"
              >
                <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black/[0.10] bg-black/[0.03] text-[11px] font-bold text-black/55">
                  {{ String.fromCharCode(65 + vi) }}
                </span>
                <div class="min-w-0 flex-1">
                  <p class="text-[13px] font-semibold text-black">{{ variant.label || `Variant ${String.fromCharCode(65 + vi)}` }}</p>
                  <p class="mt-0.5 font-mono text-[11px] text-black/40">
                    {{ [variant.platform, variant.format, variant.headline ? `"${variant.headline.slice(0, 30)}"` : ""].filter(Boolean).join(" · ") || "Not configured" }}
                  </p>
                </div>
                <button
                  v-if="variants.length > 1"
                  type="button"
                  class="shrink-0 rounded-lg p-1.5 text-black/30 hover:bg-rose-50 hover:text-rose-600"
                  aria-label="Remove variant"
                  @click.stop="removeVariant(vi)"
                >
                  <Minus class="h-3.5 w-3.5" :stroke-width="2.5" />
                </button>
                <component :is="expandedVariant === vi ? ChevronUp : ChevronDown" class="h-4 w-4 shrink-0 text-black/30" :stroke-width="1.9" />
              </div>
              <div v-show="expandedVariant === vi" class="border-t border-black/[0.06] px-4 py-4">
                <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <label class="block">
                    <span class="sim-label">Label</span>
                    <input v-model="variant.label" type="text" class="app-control mt-1.5 text-sm" />
                  </label>
                  <label class="block">
                    <span class="sim-label">Platform</span>
                    <select v-model="variant.platform" class="app-control mt-1.5 text-sm">
                      <option value="instagram">Instagram</option>
                      <option value="facebook">Facebook</option>
                      <option value="tiktok">TikTok</option>
                      <option value="google">Google</option>
                      <option value="linkedin">LinkedIn</option>
                    </select>
                  </label>
                  <label class="block">
                    <span class="sim-label">Format</span>
                    <select v-model="variant.format" class="app-control mt-1.5 text-sm">
                      <option value="">Select…</option>
                      <option v-for="f in FORMATS" :key="f" :value="f">{{ f }}</option>
                    </select>
                  </label>
                  <label class="block">
                    <span class="sim-label">Object type</span>
                    <select v-model="variant.object_type" class="app-control mt-1.5 text-sm">
                      <option v-for="t in OBJECT_TYPES" :key="t" :value="t">{{ t }}</option>
                    </select>
                  </label>
                  <label class="block">
                    <span class="sim-label">Call to action</span>
                    <select v-model="variant.call_to_action" class="app-control mt-1.5 text-sm">
                      <option>Learn More</option><option>Shop Now</option><option>Sign Up</option>
                      <option>Get Quote</option><option>Book Now</option><option>Subscribe</option>
                    </select>
                  </label>
                  <label class="block sm:col-span-2 lg:col-span-3">
                    <span class="sim-label">Headline</span>
                    <input v-model="variant.headline" type="text" class="app-control mt-1.5 text-sm" />
                  </label>
                  <label class="block sm:col-span-2 lg:col-span-3">
                    <span class="sim-label">Primary text</span>
                    <textarea v-model="variant.primary_text" rows="2" class="app-control mt-1.5 resize-none text-sm" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="sim-section">
          <div class="sim-section-header">
            <span class="sim-section-number">3</span>
            <div>
              <h2 class="sim-section-title">Audience Targeting</h2>
              <p class="sim-section-sub">Who you are reaching with this campaign</p>
            </div>
          </div>
          <div class="sim-section-body grid gap-3 sm:grid-cols-2">
            <label class="block">
              <span class="sim-label">Region</span>
              <select v-model="audienceRegion" class="app-control mt-1.5 text-sm">
                <option v-for="r in AUDIENCE_REGIONS" :key="r" :value="r">{{ r }}</option>
              </select>
            </label>
            <label class="block">
              <span class="sim-label">Estimated audience size</span>
              <input v-model.number="audienceSize" type="number" min="1000" step="10000" class="app-control mt-1.5 text-sm" />
            </label>
            <div class="block sm:col-span-2">
              <span class="sim-label mb-1.5 block">Audience type</span>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="t in AUDIENCE_TYPES"
                  :key="t"
                  type="button"
                  class="rounded-full border px-3 py-1.5 text-[12px] font-semibold capitalize transition-colors duration-150"
                  :class="audienceType === t ? 'border-[#5B7BE1]/40 bg-[#5B7BE1]/[0.06] text-[#5B7BE1]' : 'border-black/[0.10] bg-white text-black/55 hover:border-black/[0.20]'"
                  @click="audienceType = t"
                >
                  {{ t.replace("_", " ") }}
                </button>
              </div>
            </div>
            <label class="block">
              <span class="sim-label">Min age</span>
              <input v-model.number="audienceMinAge" type="number" min="13" max="64" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block">
              <span class="sim-label">Max age</span>
              <input v-model.number="audienceMaxAge" type="number" min="14" max="65" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block sm:col-span-2">
              <span class="sim-label">Interests (comma-separated)</span>
              <input v-model="interests" type="text" class="app-control mt-1.5 text-sm" />
            </label>
          </div>
        </section>

        <section class="sim-section">
          <div class="sim-section-header">
            <span class="sim-section-number">4</span>
            <div>
              <h2 class="sim-section-title">Offer &amp; Product</h2>
              <p class="sim-section-sub">What you are selling and how it is positioned</p>
            </div>
          </div>
          <div class="sim-section-body grid gap-3 sm:grid-cols-2">
            <label class="block">
              <span class="sim-label">Product type</span>
              <input v-model="offerProductType" type="text" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block">
              <span class="sim-label">Price (USD)</span>
              <input v-model="offerPriceUsd" type="number" min="0" step="0.01" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block">
              <span class="sim-label">Discount %</span>
              <input v-model="offerDiscount" type="number" min="0" max="100" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block sm:col-span-2">
              <span class="sim-label">Value proposition</span>
              <input v-model="offerValueProp" type="text" class="app-control mt-1.5 text-sm" />
            </label>
            <div class="flex flex-wrap gap-4">
              <label class="flex items-center gap-2 text-[13px] text-black/70">
                <input v-model="offerLimitedTime" type="checkbox" class="accent-[#5B7BE1]" />
                Limited time offer
              </label>
              <label class="flex items-center gap-2 text-[13px] text-black/70">
                <input v-model="offerFreeShipping" type="checkbox" class="accent-[#5B7BE1]" />
                Free shipping
              </label>
            </div>
          </div>
        </section>

        <section class="sim-section">
          <div class="sim-section-header">
            <span class="sim-section-number">5</span>
            <div>
              <h2 class="sim-section-title">Budget &amp; Goals</h2>
              <p class="sim-section-sub">Spend allocation, pacing, and performance targets</p>
            </div>
          </div>
          <div class="sim-section-body grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label class="block">
              <span class="sim-label">Daily budget</span>
              <div class="relative mt-1.5">
                <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-black/40">$</span>
                <input v-model.number="dailyBudget" type="number" min="1" class="app-control pl-6 text-sm" />
              </div>
            </label>
            <label class="block">
              <span class="sim-label">Duration (days)</span>
              <input v-model.number="durationDays" type="number" min="1" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block">
              <span class="sim-label">Currency</span>
              <select v-model="currency" class="app-control mt-1.5 text-sm">
                <option>USD</option><option>EUR</option><option>GBP</option><option>CAD</option><option>AUD</option>
              </select>
            </label>
            <div class="sm:col-span-2 lg:col-span-3">
              <div class="rounded-xl border border-black/[0.07] bg-black/[0.02] px-4 py-3 text-[13px]">
                <div class="flex items-center justify-between">
                  <span class="font-semibold text-black">Total budget</span>
                  <span class="font-mono font-semibold">{{ formatCurrency(totalBudget) }}</span>
                </div>
                <p class="mt-1 text-black/40">{{ formatCurrency(dailyBudget) }}/day × {{ durationDays }} days</p>
              </div>
            </div>
            <label class="block">
              <span class="sim-label">Bid strategy</span>
              <select v-model="bidStrategy" class="app-control mt-1.5 text-sm">
                <option v-for="s in BID_STRATEGIES" :key="s" :value="s">{{ s.replace(/_/g, " ") }}</option>
              </select>
            </label>
            <label class="block">
              <span class="sim-label">Target ROAS</span>
              <input v-model.number="targetRoas" type="number" min="0.1" step="0.1" class="app-control mt-1.5 text-sm" />
            </label>
            <label class="block">
              <span class="sim-label">Target CPA ($)</span>
              <input v-model.number="targetCpa" type="number" min="1" class="app-control mt-1.5 text-sm" />
            </label>
          </div>
        </section>

        <section class="sim-section">
          <div class="sim-section-header">
            <span class="sim-section-number">6</span>
            <div class="flex-1">
              <h2 class="sim-section-title">Connected Data Sources</h2>
              <p class="sim-section-sub">Live integrations improve forecast accuracy for platform and budget analysis</p>
            </div>
            <NuxtLink to="/app/connections" class="app-button button-secondary gap-1.5 px-3 text-[13px]">Manage →</NuxtLink>
          </div>
          <div class="sim-section-body">
            <div class="flex flex-wrap gap-2">
              <div
                v-for="conn in connections"
                :key="conn.id"
                class="flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[13px] font-semibold"
                :class="conn.connected ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-black/[0.08] bg-black/[0.02] text-black/40'"
              >
                <span class="h-2 w-2 shrink-0 rounded-full" :class="conn.connected ? 'bg-emerald-500' : 'bg-black/20'" />
                {{ conn.label }}
              </div>
            </div>
          </div>
        </section>
      </div>

      <aside class="space-y-4 lg:sticky lg:top-4">
        <div class="rounded-2xl border border-black/[0.07] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <h3 class="mb-3 text-[11px] font-bold uppercase tracking-wide text-black/40">Analysis Focus</h3>
          <p class="mb-3 text-[12px] leading-relaxed text-black/50">What do you want Solvomo to analyse?</p>
          <div class="space-y-1">
            <button
              v-for="opt in FOCUS_OPTIONS"
              :key="opt.tab"
              type="button"
              class="w-full rounded-xl px-3 py-2.5 text-left transition-colors duration-150"
              :class="analysisTab === opt.tab ? 'bg-[#5B7BE1]/[0.07] ring-1 ring-[#5B7BE1]/20' : 'hover:bg-black/[0.03]'"
              @click="analysisTab = opt.tab"
            >
              <p class="text-[13px] font-semibold leading-snug" :class="analysisTab === opt.tab ? 'text-[#5B7BE1]' : 'text-black'">{{ opt.label }}</p>
              <p class="mt-0.5 text-[11px] leading-relaxed text-black/45">{{ opt.description }}</p>
            </button>
          </div>
        </div>

        <div class="rounded-2xl border border-black/[0.07] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div class="mb-3 flex items-center justify-between">
            <h3 class="text-[11px] font-bold uppercase tracking-wide text-black/40">Simulation Readiness</h3>
            <span class="font-mono text-[12px] font-semibold text-black">{{ overallReadiness }}%</span>
          </div>
          <div class="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.06]">
            <div
              class="h-full rounded-full transition-all duration-300"
              :class="overallReadiness >= 80 ? 'bg-emerald-500' : overallReadiness >= 50 ? 'bg-amber-400' : 'bg-rose-400'"
              :style="{ width: `${overallReadiness}%` }"
            />
          </div>
          <div class="space-y-1.5">
            <div v-for="(item, key) in readiness" :key="key" class="flex items-start gap-2.5">
              <component
                :is="item.status === 'ready' ? CheckCircle2 : item.status === 'warning' ? CircleAlert : item.status === 'partial' ? CircleDot : Minus"
                class="mt-0.5 h-3.5 w-3.5 shrink-0"
                :class="{
                  'text-emerald-500': item.status === 'ready',
                  'text-amber-500': item.status === 'warning',
                  'text-[#5B7BE1]': item.status === 'partial',
                  'text-black/25': item.status === 'missing',
                }"
                :stroke-width="2"
              />
              <div class="min-w-0 flex-1">
                <p class="text-[12px] font-semibold capitalize text-black">{{ key }}</p>
                <p v-if="item.note" class="text-[11px] leading-tight text-black/45">{{ item.note }}</p>
              </div>
              <span
                class="shrink-0 rounded-full border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                :class="{
                  'border-emerald-200 bg-emerald-50 text-emerald-700': item.status === 'ready',
                  'border-amber-200 bg-amber-50 text-amber-700': item.status === 'warning',
                  'border-[#5B7BE1]/30 bg-[#5B7BE1]/[0.05] text-[#5B7BE1]': item.status === 'partial',
                  'border-black/10 bg-black/[0.03] text-black/35': item.status === 'missing',
                }"
              >
                {{ item.status }}
              </span>
            </div>
          </div>
        </div>

        <div class="space-y-2">
          <button
            type="button"
            class="flex w-full items-center justify-center gap-2 rounded-2xl border border-black bg-black py-3.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="running"
            @click="runSimulation"
          >
            <Loader2 v-if="running" class="h-4 w-4 animate-spin" :stroke-width="2.5" />
            <Play v-else class="h-4 w-4" :stroke-width="2.5" />
            {{ running ? "Running simulation…" : "Run Simulation" }}
          </button>
          <p class="text-center text-[11px] text-black/35">
            Analysis focus: <strong class="text-black/55">{{ FOCUS_OPTIONS.find((o) => o.tab === analysisTab)?.label }}</strong>
          </p>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.sim-section {
  @apply rounded-2xl border border-black/[0.07] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)];
}
.sim-section-header {
  @apply flex items-start gap-3 border-b border-black/[0.06] px-5 py-4;
}
.sim-section-number {
  @apply flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-[11px] font-bold text-white;
}
.sim-section-title {
  @apply text-[14px] font-bold leading-snug text-black;
}
.sim-section-sub {
  @apply mt-0.5 text-[12px] leading-relaxed text-black/45;
}
.sim-section-body {
  @apply px-5 py-4;
}
.sim-label {
  @apply block text-[11px] font-bold uppercase tracking-wide text-black/40;
}

.sim-loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(248, 249, 251, 0.72);
  backdrop-filter: blur(10px);
}
.sim-loading-card {
  display: flex;
  width: 100%;
  max-width: 24rem;
  flex-direction: column;
  align-items: center;
  gap: 1.1rem;
  border-radius: var(--sv-radius-card, 24px);
  border: 1px solid rgba(15, 23, 42, 0.06);
  background: #fff;
  padding: 2.4rem 2rem;
  box-shadow: 0 30px 80px -40px rgba(15, 23, 42, 0.4);
}
.sim-loading-title {
  font-size: 1.05rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--sv-text, #0f172a);
}
.sim-loading-phase {
  min-height: 1.2rem;
  font-size: 0.85rem;
  font-weight: 540;
  color: var(--sv-text-soft, rgba(15, 23, 42, 0.55));
}
.sim-overlay-enter-active,
.sim-overlay-leave-active {
  transition: opacity 0.25s ease;
}
.sim-overlay-enter-from,
.sim-overlay-leave-to {
  opacity: 0;
}
</style>
