import { IssuePlaceholder } from "../components/dev/IssuePlaceholder";

export function TenantDashboardPage() {
  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <h1 className="qk-sr-only">Dashboard Tenant</h1>
      <IssuePlaceholder
        issues="Issue #10"
        title="Dashboard Tenant"
        modulePath="src/pages/TenantDashboardPage.tsx"
        summary="Placeholder rute /tenant/dashboard untuk manajemen profil stan, jumlah antrean, dan estimasi waktu tunggu (Issue #10) dengan data mock dari src/data/storage.ts."
      />
    </div>
  );
}
