/**
 * Demo stand-in for app2's nuxt-auth-utils `useAuth`. The static demo is always
 * "signed in" as a fixed mock user; logout is a no-op.
 */
export function useAuth() {
  return {
    isAuthenticated: computed(() => true),
    displayName: computed(() => "Avery Chen"),
    displayEmail: computed(() => "avery@northwind.co"),
    activeUserId: computed(() => "demo-user"),
    async logout() {
      /* no-op in the static demo */
    },
  };
}
