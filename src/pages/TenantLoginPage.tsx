import { IssuePlaceholder } from "../components/dev/IssuePlaceholder";

export function TenantLoginPage() {
  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <h1 className="qk-sr-only">Masuk Tenant</h1>
      <IssuePlaceholder
        issues="Issue #9"
        title="Halaman Login Tenant"
        modulePath="src/pages/TenantLoginPage.tsx"
        summary="Placeholder rute /tenant/login untuk implementasi autentikasi dummy pengelola tenant (Issue #9) menggunakan komponen Input/Button dan helper setMockSession dari src/data/storage.ts."
      />
    </div>
  );
}
