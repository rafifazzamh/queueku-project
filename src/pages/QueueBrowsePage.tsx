import { useCallback, useState } from "react";
import { EmptyState } from "../components/feedback/StateViews";
import { Badge, Button, Card } from "../components/ui";
import { getMockTenants } from "../data/storage";
import { getQueueLoadLevel, type TenantProfile } from "../data/types";
import { TenantOverviewModal } from "../features/queues/TenantOverviewModal";
import "./QueueBrowsePage.css";

type QueueMode = "dine-in" | "takeaway";
type QueueSort = "fewest-queue" | "fastest-wait";

interface TenantQueueSummary {
  tenant: TenantProfile;
  queueCount: number;
  waitMinutes: number;
}

function getQueueSummary(
  tenant: TenantProfile,
  mode: QueueMode
): TenantQueueSummary {
  return {
    tenant,
    queueCount:
      mode === "dine-in"
        ? (tenant.dineInCount ?? tenant.queueCount)
        : (tenant.takeAwayCount ?? tenant.queueCount),
    waitMinutes:
      mode === "dine-in"
        ? (tenant.avgDineInMinutes ?? tenant.estimatedWaitMinutes)
        : (tenant.avgTakeAwayMinutes ?? tenant.estimatedWaitMinutes),
  };
}

function getUpdatedLabel(tenants: TenantProfile[]): string {
  const latestUpdatedAt = tenants.reduce<number | null>((latest, tenant) => {
    const updatedAt = Date.parse(tenant.updatedAt);
    if (Number.isNaN(updatedAt)) {
      return latest;
    }
    return latest === null ? updatedAt : Math.max(latest, updatedAt);
  }, null);

  if (latestUpdatedAt === null) {
    return "Waktu pembaruan belum tersedia";
  }

  const elapsedMinutes = Math.max(
    0,
    Math.floor((Date.now() - latestUpdatedAt) / 60_000)
  );
  if (elapsedMinutes < 1) {
    return "Baru saja diperbarui";
  }
  if (elapsedMinutes < 60) {
    return `Diperbarui ${elapsedMinutes} menit yang lalu`;
  }

  const elapsedHours = Math.floor(elapsedMinutes / 60);
  if (elapsedHours < 24) {
    return `Diperbarui ${elapsedHours} jam yang lalu`;
  }

  const dateLabel = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(latestUpdatedAt);
  return `Data terakhir ${dateLabel}`;
}

function getLoadLabel(isOpen: boolean, queueCount: number): string {
  const level = getQueueLoadLevel({ isOpen, queueCount });
  switch (level) {
    case "quiet":
      return "Sepi";
    case "moderate":
      return "Sedang";
    case "busy":
      return "Ramai";
    case "closed":
      return "Tutup";
  }
}

function getLoadTone(
  isOpen: boolean,
  queueCount: number
): "success" | "warning" | "danger" | "neutral" {
  const level = getQueueLoadLevel({ isOpen, queueCount });
  switch (level) {
    case "quiet":
      return "success";
    case "moderate":
      return "warning";
    case "busy":
      return "danger";
    case "closed":
      return "neutral";
  }
}

export function QueueBrowsePage() {
  const [mode, setMode] = useState<QueueMode>("dine-in");
  const [sort, setSort] = useState<QueueSort>("fewest-queue");
  const [selectedTenant, setSelectedTenant] = useState<TenantProfile | null>(
    null
  );
  const tenants = getMockTenants();
  const updatedLabel = getUpdatedLabel(tenants);
  const tenantSummaries = tenants
    .map((tenant) => getQueueSummary(tenant, mode))
    .sort((left, right) => {
      if (left.tenant.isOpen !== right.tenant.isOpen) {
        return left.tenant.isOpen ? -1 : 1;
      }

      const valueDifference =
        sort === "fewest-queue"
          ? left.queueCount - right.queueCount
          : left.waitMinutes - right.waitMinutes;
      return (
        valueDifference ||
        left.tenant.name.localeCompare(right.tenant.name, "id")
      );
    });
  const openTenantCount = tenants.filter((tenant) => tenant.isOpen).length;
  const closeTenantOverview = useCallback(() => {
    setSelectedTenant(null);
  }, []);

  return (
    <main className="qk-queue-page">
      <header className="qk-queue-heading">
        <div>
          <p className="qk-queue-eyebrow">QueueKu · Kantin Kampus</p>
          <h1 className="qk-queue-title">Antrean Kantin</h1>
          <p className="qk-queue-subtitle">
            Pilih tenant kantin yang paling pas dengan jadwalmu.
          </p>
        </div>
        <p className="qk-queue-updated" role="status">
          <span className="qk-queue-updated__dot" aria-hidden="true" />
          {updatedLabel}
        </p>
      </header>

      <section className="qk-queue-controls" aria-label="Pengaturan antrean">
        <div
          className="qk-queue-tabs"
          role="group"
          aria-label="Jenis pesanan"
        >
          <Button
            className="qk-queue-tabs__button"
            variant={mode === "dine-in" ? "primary" : "ghost"}
            size="sm"
            aria-pressed={mode === "dine-in"}
            onClick={() => setMode("dine-in")}
          >
            Dine-in
          </Button>
          <Button
            className="qk-queue-tabs__button"
            variant={mode === "takeaway" ? "primary" : "ghost"}
            size="sm"
            aria-pressed={mode === "takeaway"}
            onClick={() => setMode("takeaway")}
          >
            Takeaway
          </Button>
        </div>

        <div
          className="qk-queue-sort"
          role="group"
          aria-label="Urutkan tenant"
        >
          <span className="qk-queue-sort__label">Urutkan:</span>
          <Button
            className="qk-queue-sort__button"
            variant={sort === "fewest-queue" ? "primary" : "ghost"}
            size="sm"
            aria-pressed={sort === "fewest-queue"}
            onClick={() => setSort("fewest-queue")}
          >
            Antrean paling sedikit
          </Button>
          <Button
            className="qk-queue-sort__button"
            variant={sort === "fastest-wait" ? "primary" : "ghost"}
            size="sm"
            aria-pressed={sort === "fastest-wait"}
            onClick={() => setSort("fastest-wait")}
          >
            Waktu tunggu tercepat
          </Button>
        </div>
      </section>

      <div className="qk-queue-results-heading">
        <h2 className="qk-queue-results-heading__title">Tenant kantin</h2>
        <span className="qk-queue-results-heading__count">
          {openTenantCount} buka
        </span>
      </div>

      {openTenantCount === 0 ? (
        <EmptyState
          title="Data antrean belum tersedia"
          description="Coba lagi beberapa saat lagi. Informasi antrean tenant akan muncul di sini."
        />
      ) : null}

      {tenantSummaries.length > 0 ? (
        <div className="qk-queue-grid">
          {tenantSummaries.map(({ tenant, queueCount, waitMinutes }) => (
            <article
              className={
                tenant.isOpen
                  ? "qk-queue-card"
                  : "qk-queue-card qk-queue-card--closed"
              }
              key={tenant.id}
            >
              <Card
                padding="none"
                interactive
                className="qk-queue-card__surface"
              >
                <button
                  type="button"
                  className="qk-queue-card__button"
                  disabled={!tenant.isOpen}
                  aria-label={
                    tenant.isOpen
                      ? `Lihat ringkasan ${tenant.name}`
                      : `${tenant.name} sedang tutup`
                  }
                  onClick={() => setSelectedTenant(tenant)}
                >
                  <div className="qk-queue-card__media">
                    {tenant.photoUrl ? (
                      <img
                        className="qk-queue-card__image"
                        src={tenant.photoUrl}
                        alt=""
                      />
                    ) : (
                      <div
                        className="qk-queue-card__image-placeholder"
                        aria-hidden="true"
                      >
                        <span>{tenant.category}</span>
                      </div>
                    )}
                    <Badge
                      className="qk-queue-card__status"
                      tone={getLoadTone(tenant.isOpen, queueCount)}
                    >
                      {getLoadLabel(tenant.isOpen, queueCount)}
                    </Badge>
                  </div>

                  <div className="qk-queue-card__content">
                    <div className="qk-queue-card__title-row">
                      <div>
                        <h3 className="qk-queue-card__title">{tenant.name}</h3>
                        <p className="qk-queue-card__meta">
                          {tenant.location} · {tenant.operatingHours}
                        </p>
                      </div>
                    </div>

                    <div className="qk-queue-card__stats">
                      <div>
                        <span className="qk-queue-card__stat-label">
                          Antrean
                        </span>
                        <strong className="qk-queue-card__stat-value">
                          {tenant.isOpen ? `${queueCount} pesanan` : "—"}
                        </strong>
                      </div>
                      <div className="qk-queue-card__wait">
                        <span className="qk-queue-card__stat-label">
                          Estimasi tunggu
                        </span>
                        <strong className="qk-queue-card__stat-value">
                          {tenant.isOpen ? `± ${waitMinutes} mnt` : "—"}
                        </strong>
                      </div>
                    </div>

                    <span className="qk-queue-card__action">
                      {tenant.isOpen ? "Lihat tenant" : "Tidak tersedia"}
                    </span>
                  </div>
                </button>
              </Card>
            </article>
          ))}
        </div>
      ) : null}

      <TenantOverviewModal
        tenant={selectedTenant}
        isOpen={selectedTenant !== null}
        onClose={closeTenantOverview}
      />
    </main>
  );
}
