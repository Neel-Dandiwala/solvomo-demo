<script setup lang="ts">
useHead({ title: "Settings — Solvomo" });

const currencies = ["USD", "EUR", "GBP", "CAD", "AUD"];
const attribution = ["Multi-touch", "Last touch", "First touch", "Data-driven"];

const brandName = ref("Northwind Apparel");
const websiteUrl = ref("https://northwind.example.com");
const industry = ref("Apparel & Accessories");
const currency = ref("USD");
const attributionPreference = ref("Multi-touch");
const userName = ref("Avery Chen");
const userEmail = ref("avery@northwind.co");

const billing = {
  plan: "Growth",
  credits: "4,820 / 10,000",
  renews: "Jul 1, 2026",
  seats: "3 of 5",
};
</script>

<template>
  <div class="max-w-full space-y-5 overflow-x-hidden pb-2">
    <PageHeader
      title="Settings"
      description="Manage your profile, brand, and billing."
      dense
      metadata-tight
      hide-context
    />

    <div class="grid gap-4 lg:grid-cols-2">
      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <h3 class="sv-card-title">User</h3>
        <div class="mt-4 space-y-4 border-t border-black/[0.06] pt-4">
          <label class="block">
            <span class="sv-control-label">Full name</span>
            <input v-model="userName" type="text" class="app-control mt-1.5" />
          </label>
          <label class="block">
            <span class="sv-control-label">Email</span>
            <input v-model="userEmail" type="email" class="app-control mt-1.5" />
          </label>
          <div class="flex justify-end">
            <button type="button" class="app-button button-primary text-sm">Save user</button>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard variant="frame" padding="md" class="border border-black/[0.06]">
        <h3 class="sv-card-title">Brand profile</h3>
        <div class="mt-4 grid gap-4 border-t border-black/[0.06] pt-4 sm:grid-cols-2">
          <label class="block sm:col-span-2">
            <span class="sv-control-label">Brand name</span>
            <input v-model="brandName" type="text" class="app-control mt-1.5" />
          </label>
          <label class="block sm:col-span-2">
            <span class="sv-control-label">Website</span>
            <input v-model="websiteUrl" type="url" class="app-control mt-1.5" />
          </label>
          <label class="block">
            <span class="sv-control-label">Industry</span>
            <input v-model="industry" type="text" class="app-control mt-1.5" />
          </label>
          <label class="block">
            <span class="sv-control-label">Currency</span>
            <select v-model="currency" class="app-control mt-1.5">
              <option v-for="c in currencies" :key="c" :value="c">{{ c }}</option>
            </select>
          </label>
          <label class="block sm:col-span-2">
            <span class="sv-control-label">Attribution preference</span>
            <select v-model="attributionPreference" class="app-control mt-1.5">
              <option v-for="a in attribution" :key="a" :value="a">{{ a }}</option>
            </select>
          </label>
          <div class="flex justify-end sm:col-span-2">
            <button type="button" class="app-button button-primary text-sm">Save brand</button>
          </div>
        </div>
      </SurfaceCard>
    </div>

    <SurfaceCard variant="soft" padding="md" class="border border-black/[0.06]">
      <h3 class="sv-card-title">Billing</h3>
      <div class="mt-4 grid grid-cols-2 gap-4 border-t border-black/[0.06] pt-4 sm:grid-cols-4">
        <div>
          <p class="sv-section-title">Plan</p>
          <p class="mt-2 text-[18px] font-semibold text-black">{{ billing.plan }}</p>
        </div>
        <div>
          <p class="sv-section-title">Credits</p>
          <p class="mt-2 text-[18px] font-semibold text-black">{{ billing.credits }}</p>
        </div>
        <div>
          <p class="sv-section-title">Renews</p>
          <p class="mt-2 text-[18px] font-semibold text-black">{{ billing.renews }}</p>
        </div>
        <div>
          <p class="sv-section-title">Seats</p>
          <p class="mt-2 text-[18px] font-semibold text-black">{{ billing.seats }}</p>
        </div>
      </div>
      <div class="mt-5 flex flex-wrap gap-3">
        <button type="button" class="app-button button-primary text-sm">Upgrade plan</button>
        <button type="button" class="app-button button-secondary text-sm">Manage payment method</button>
      </div>
    </SurfaceCard>
  </div>
</template>
