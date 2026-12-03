import { Button, Modal } from "../../components/ui";
import type { TenantProfile } from "../../data/types";

export interface TenantOverviewModalProps {
  tenant: TenantProfile | null;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Placeholder module for Issue #12 (Tenant overview popup).
 * Reuses the shared accessible Modal primitive without locking in #12 layout/copy.
 */
export function TenantOverviewModal({
  tenant,
  isOpen,
  onClose,
}: TenantOverviewModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={tenant ? tenant.name : "Detail Tenant"}
      description="Slot popup detail tenant untuk Issue #12 (src/features/queues/TenantOverviewModal.tsx)."
      footer={
        <Button variant="secondary" onClick={onClose}>
          Tutup
        </Button>
      }
    >
      <p style={{ margin: 0, color: "var(--qk-color-text-secondary)" }}>
        Konten detail tenant dan status antrean untuk Issue #12 akan diisi pada modul ini.
      </p>
    </Modal>
  );
}
