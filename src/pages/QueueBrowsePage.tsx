import { useState } from "react";
import { IssuePlaceholder } from "../components/dev/IssuePlaceholder";
import { Button } from "../components/ui";
import { TenantOverviewModal } from "../features/queues/TenantOverviewModal";

export function QueueBrowsePage() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <h1 className="qk-sr-only">Antrean Kantin</h1>
      <IssuePlaceholder
        issues="Issue #11 & #12"
        title="Daftar Antrean Kantin & Popup Detail Tenant"
        modulePath="src/pages/QueueBrowsePage.tsx"
        summary="Placeholder rute /queues untuk penjelajahan antrean kantin publik (Issue #11) dan popup detail tenant (Issue #12) menggunakan data dari getMockTenants() di src/data/storage.ts."
      >
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setPreviewOpen(true)}
        >
          Pratinjau Slot Popup (#12)
        </Button>
      </IssuePlaceholder>

      <TenantOverviewModal
        tenant={null}
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </div>
  );
}
