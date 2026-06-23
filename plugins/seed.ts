import type { BrandProfile, Workspace } from "~/types/app-shell";

/**
 * Seeds the workspace/brand context that app2's shell components read via
 * useWorkspaceContext(). Runs on both server and client so prerendered HTML and
 * hydration agree. Demo-only mock data.
 */
export default defineNuxtPlugin(() => {
  const {
    workspaces,
    brandProfiles,
    currentWorkspaceId,
    currentBrandProfileId,
  } = useWorkspaceContext();

  if (workspaces.value.length) return;

  const ws: Workspace[] = [
    { id: "ws-northwind", name: "Northwind" },
    { id: "ws-acme", name: "Acme Collective" },
  ];

  const profiles: BrandProfile[] = [
    {
      id: "bp-northwind",
      name: "Northwind Apparel",
      brandName: "Northwind Apparel",
      workspaceId: "ws-northwind",
      currency: "USD",
      attributionPreference: "multi_touch",
      industry: "Apparel & Accessories",
    },
    {
      id: "bp-acme",
      name: "Acme Collective",
      brandName: "Acme Collective",
      workspaceId: "ws-acme",
      currency: "USD",
      attributionPreference: "last_touch",
      industry: "Home & Lifestyle",
    },
  ];

  workspaces.value = ws;
  brandProfiles.value = profiles;
  currentWorkspaceId.value = "ws-northwind";
  currentBrandProfileId.value = "bp-northwind";
});
