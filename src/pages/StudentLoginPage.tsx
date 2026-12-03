import { IssuePlaceholder } from "../components/dev/IssuePlaceholder";

export function StudentLoginPage() {
  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <h1 className="qk-sr-only">Masuk Mahasiswa</h1>
      <IssuePlaceholder
        issues="Issue #8"
        title="Halaman Login Mahasiswa"
        modulePath="src/pages/StudentLoginPage.tsx"
        summary="Placeholder rute /login untuk implementasi autentikasi dummy mahasiswa (Issue #8) menggunakan komponen Input/Button dan helper setMockSession dari src/data/storage.ts."
      />
    </div>
  );
}
