import { Badge, Modal } from "../../components/ui";
import { getQueueLoadLevel, type TenantProfile } from "../../data/types";
import "./TenantOverviewModal.css";

export interface TenantOverviewModalProps {
  tenant: TenantProfile | null;
  isOpen: boolean;
  onClose: () => void;
}

function getStatus(tenant: TenantProfile) {
  switch (getQueueLoadLevel(tenant)) {
    case "quiet":
      return { label: "Sepi", tone: "success" as const };
    case "moderate":
      return { label: "Sedang", tone: "warning" as const };
    case "busy":
      return { label: "Ramai", tone: "danger" as const };
    case "closed":
      return { label: "Tutup", tone: "neutral" as const };
  }
}

function getFallbackPhotoUrl(tenant: TenantProfile): string | undefined {
  if (tenant.category === "Nasi & Lauk") {
    return "/assets/ayam2.svg";
  }
  if (tenant.category === "Ayam & Sambal") {
    return "/assets/ayam1.svg";
  }
  return undefined;
}

export function TenantOverviewModal({
  tenant,
  isOpen,
  onClose,
}: TenantOverviewModalProps) {
  const status = tenant ? getStatus(tenant) : null;
  const photoUrl =
    tenant?.photoUrl || (tenant ? getFallbackPhotoUrl(tenant) : undefined);

  return (
    <Modal
      isOpen={isOpen && tenant !== null}
      onClose={onClose}
      title="Tenant Overview"
      className="qk-tenant-overview-dialog"
      closeButtonLabel="Tutup popup tenant"
      closeButtonContent={
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6 6L18 18M18 6L6 18"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </svg>
      }
    >
      {tenant && status ? (
        <div className="qk-tenant-overview">
          {photoUrl ? (
            <img
              className="qk-tenant-overview__photo"
              src={photoUrl}
              alt={`Hidangan dari ${tenant.name}`}
            />
          ) : (
            <div
              className="qk-tenant-overview__photo-fallback"
              role="img"
              aria-label={`${tenant.name}, ${tenant.category}`}
            >
              <span>{tenant.category}</span>
            </div>
          )}

          <div className="qk-tenant-overview__summary">
            <div className="qk-tenant-overview__identity">
              <h3 className="qk-tenant-overview__name">{tenant.name}</h3>
              <Badge tone={status.tone}>{status.label}</Badge>
            </div>
            <p className="qk-tenant-overview__meta">
              {tenant.queueCount} pesanan
              <span aria-hidden="true"> · </span>
              {tenant.isOpen ? `Buka ${tenant.operatingHours}` : "Tutup"}
            </p>
          </div>

          <section
            className="qk-tenant-overview__wait"
            aria-labelledby="qk-tenant-overview-wait-title"
          >
            <h4
              className="qk-tenant-overview__wait-title"
              id="qk-tenant-overview-wait-title"
            >
              Estimasi Waktu Tunggu
            </h4>
            <div className="qk-tenant-overview__wait-content">
              <div className="qk-tenant-overview__estimate">
                <strong>
                  {tenant.isOpen
                    ? `± ${tenant.estimatedWaitMinutes}′`
                    : "Tutup"}
                </strong>
                <p>Termasuk antrean dine-in dan take away</p>
              </div>

              <div className="qk-tenant-overview__queue-split">
                <div className="qk-tenant-overview__queue-type">
                  <span className="qk-tenant-overview__queue-label">
                    Take Away
                  </span>
                  <strong>{tenant.takeAwayCount ?? "—"}</strong>
                  <span className="qk-tenant-overview__queue-unit">
                    Pesanan
                  </span>
                </div>
                <div className="qk-tenant-overview__queue-type">
                  <span className="qk-tenant-overview__queue-label">
                    Dine-in
                  </span>
                  <strong>{tenant.dineInCount ?? "—"}</strong>
                  <span className="qk-tenant-overview__queue-unit">
                    Pesanan
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </Modal>
  );
}
