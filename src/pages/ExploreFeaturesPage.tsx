import { useState } from "react";
import { Badge, Button } from "../components/ui";
import { getMockTenants } from "../data/storage";
import { getQueueLoadLevel, type TenantProfile } from "../data/types";
import { TenantOverviewModal } from "../features/queues/TenantOverviewModal";
import { LandingFooter } from "../features/landing/LandingFooter";
import { LandingHeader } from "../features/landing/LandingHeader";
import { LandingAssetImage } from "../features/landing/LandingAssetImage";
import "../features/landing/LandingPage.css";
import "./ExploreFeaturesPage.css";

type QueueSort = "fewest-queue" | "fastest-wait";

const FEATURE_SLIDES = [
  {
    title: "Pantau Antrean",
    description: (
      <>
        Jumlah pesanan dalam antrean dan kondisi <strong>setiap tenant.</strong>
        <br />
        <br />
        <strong>Urutkan tenant</strong> berdasarkan waktu tunggu.
      </>
    ),
  },
  {
    title: "Tenant Overview",
    description: "Cek setiap tenant ada berapa pesanan dan detail lainnya!",
  },
] as const;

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

function getTenantPhoto(tenant: TenantProfile): string | undefined {
  if (tenant.photoUrl) {
    return tenant.photoUrl;
  }
  if (tenant.category === "Nasi & Lauk") {
    return "/assets/ayam2.svg";
  }
  if (tenant.category === "Ayam & Sambal") {
    return "/assets/ayam1.svg";
  }
  return undefined;
}

function getSortedTenants(tenants: TenantProfile[], sort: QueueSort) {
  return tenants
    .filter((tenant) => tenant.isOpen)
    .sort((left, right) => {
      const difference =
        sort === "fewest-queue"
          ? left.queueCount - right.queueCount
          : left.estimatedWaitMinutes - right.estimatedWaitMinutes;
      return difference || left.name.localeCompare(right.name, "id");
    });
}

function StoreIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M5 13.5h22v13H5v-13ZM4 10l2-5h20l2 5v3.5a4 4 0 0 1-7 2.65 4 4 0 0 1-7 0 4 4 0 0 1-7-2.65V10Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 26.5v-7h8v7" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={direction === "next" ? "qk-explore-arrow--next" : ""}
    >
      <path
        d="M19 12H5m0 0 7 7m-7-7 7-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QueuePreview({ tenants }: { tenants: TenantProfile[] }) {
  return (
    <div className="qk-explore-queue-preview">
      <div className="qk-explore-queue-preview__header">
        <StoreIcon />
        <h2>Tenant Kantin</h2>
        <span>Urutkan: Waktu Tunggu <span aria-hidden="true">⌄</span></span>
      </div>
      <div className="qk-explore-queue-preview__list">
        {tenants.slice(0, 3).map((tenant) => {
          const status = getStatus(tenant);
          const photo = getTenantPhoto(tenant);

          return (
            <div className="qk-explore-queue-preview__row" key={tenant.id}>
              {photo ? (
                <LandingAssetImage
                  src={photo}
                  alt=""
                  className="qk-explore-queue-preview__image"
                  fallback={
                    <span className="qk-explore-queue-preview__image-fallback">
                      {tenant.category}
                    </span>
                  }
                />
              ) : (
                <span className="qk-explore-queue-preview__image-fallback">
                  {tenant.category}
                </span>
              )}
              <div className="qk-explore-queue-preview__tenant">
                <strong>{tenant.name}</strong>
                <span>{tenant.queueCount} pesanan</span>
              </div>
              <Badge tone={status.tone}>{status.label}</Badge>
              <div className="qk-explore-queue-preview__wait">
                <strong>{tenant.estimatedWaitMinutes}</strong>
                <span>menit</span>
              </div>
            </div>
          );
        })}
        {tenants.length === 0 && (
          <p className="qk-explore-empty">
            Belum ada tenant yang buka untuk ditampilkan.
          </p>
        )}
      </div>
    </div>
  );
}

function TenantOverviewPreview({ tenant }: { tenant: TenantProfile | undefined }) {
  if (!tenant) {
    return (
      <div className="qk-explore-empty qk-explore-empty--overview">
        Tenant overview akan tampil saat tersedia data tenant yang buka.
      </div>
    );
  }

  const status = getStatus(tenant);
  const photo = getTenantPhoto(tenant);

  return (
    <div className="qk-explore-overview-preview">
      <div className="qk-explore-overview-preview__bar">
        <span>Tenant Overview</span>
        <span className="qk-explore-overview-preview__close" aria-hidden="true">
          ×
        </span>
      </div>
      {photo ? (
        <LandingAssetImage
          src={photo}
          alt={`Hidangan dari ${tenant.name}`}
          className="qk-explore-overview-preview__photo"
          fallback={
            <span className="qk-explore-overview-preview__photo-fallback">
              {tenant.category}
            </span>
          }
        />
      ) : (
        <span className="qk-explore-overview-preview__photo-fallback">
          {tenant.category}
        </span>
      )}
      <div className="qk-explore-overview-preview__identity">
        <div>
          <h2>{tenant.name}</h2>
          <p>{tenant.queueCount} pesanan · Buka {tenant.operatingHours}</p>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>
      <div className="qk-explore-overview-preview__wait">
        <div>
          <span>Estimasi Waktu Tunggu</span>
          <strong>± {tenant.estimatedWaitMinutes}′</strong>
          <small>Termasuk antrean dine-in dan take away</small>
        </div>
        <div className="qk-explore-overview-preview__split">
          <div>
            <span>Take Away</span>
            <strong>{tenant.takeAwayCount ?? "—"}</strong>
            <small>Pesanan</small>
          </div>
          <div>
            <span>Dine-in</span>
            <strong>{tenant.dineInCount ?? "—"}</strong>
            <small>Pesanan</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExploreFeaturesPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [sort, setSort] = useState<QueueSort>("fewest-queue");
  const [selectedTenant, setSelectedTenant] = useState<TenantProfile | null>(
    null
  );
  const tenants = getMockTenants();
  const openTenants = getSortedTenants(tenants, sort);
  const feature = FEATURE_SLIDES[activeSlide];

  function changeSlide(direction: number) {
    setActiveSlide(
      (current) =>
        (current + direction + FEATURE_SLIDES.length) % FEATURE_SLIDES.length
    );
  }

  return (
    <div className="qk-landing-page qk-explore-page">
      <a className="qk-skip-link" href="#explore-main">
        Lewati ke konten utama
      </a>
      <LandingHeader />
      <main id="explore-main" className="qk-explore-main" tabIndex={-1}>
        <div className="qk-landing-container">
          <header className="qk-explore-heading">
            <h1>
              Kenali Fitur Queue<span>Ku</span>
            </h1>
            <p>Pilih fitur untuk melihat cara kerjanya</p>
          </header>

          <section
            className="qk-explore-carousel"
            aria-label="Demo fitur QueueKu"
            aria-roledescription="carousel"
          >
            <div className="qk-explore-carousel__visual" aria-live="polite">
              {activeSlide === 0 ? (
                <QueuePreview tenants={openTenants} />
              ) : (
                <TenantOverviewPreview tenant={openTenants[0]} />
              )}
            </div>
            <div className="qk-explore-carousel__copy">
              <div>
                <p className="qk-explore-carousel__step">
                  Fitur {activeSlide + 1} dari {FEATURE_SLIDES.length}
                </p>
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
              </div>
              <div className="qk-explore-carousel__controls">
                <button
                  type="button"
                  className={`qk-explore-arrow-button ${
                    activeSlide === 0 ? "qk-explore-arrow-button--light" : ""
                  }`}
                  aria-label="Fitur sebelumnya"
                  onClick={() => changeSlide(-1)}
                >
                  <ArrowIcon direction="previous" />
                </button>
                <button
                  type="button"
                  className={`qk-explore-arrow-button ${
                    activeSlide !== FEATURE_SLIDES.length - 1
                      ? ""
                      : "qk-explore-arrow-button--light"
                  }`}
                  aria-label="Fitur berikutnya"
                  onClick={() => changeSlide(1)}
                >
                  <ArrowIcon direction="next" />
                </button>
              </div>
            </div>
          </section>

          <section className="qk-explore-demo" aria-labelledby="explore-demo-title">
            <div className="qk-explore-demo__heading">
              <div>
                <h2 id="explore-demo-title">Demo Fitur</h2>
                <p>
                  Coba fitur <strong>QueueKu</strong> dengan data contoh sebagai
                  berikut
                </p>
              </div>
              <span className="qk-explore-demo__updated">
                <span aria-hidden="true" />
                Data contoh · Bukan data aktual
              </span>
            </div>

            <div className="qk-explore-demo__toolbar">
              <div>
                <h3>Antrean Kantin</h3>
                <p>Pilih tenant dengan waktu tunggu yang paling pas dengan jadwalmu</p>
              </div>
              <div
                className="qk-explore-sort"
                role="group"
                aria-label="Urutkan demo tenant"
              >
                <span>Urutkan:</span>
                <Button
                  variant={sort === "fewest-queue" ? "primary" : "ghost"}
                  size="sm"
                  aria-pressed={sort === "fewest-queue"}
                  onClick={() => setSort("fewest-queue")}
                >
                  Antrean paling sedikit
                </Button>
                <span className="qk-explore-sort__divider" aria-hidden="true">
                  |
                </span>
                <Button
                  variant={sort === "fastest-wait" ? "primary" : "ghost"}
                  size="sm"
                  aria-pressed={sort === "fastest-wait"}
                  onClick={() => setSort("fastest-wait")}
                >
                  Waktu tunggu tercepat
                </Button>
              </div>
            </div>

            {openTenants.length > 0 ? (
              <div className="qk-explore-demo__cards">
                {openTenants.slice(0, 3).map((tenant) => {
                  const status = getStatus(tenant);
                  const photo = getTenantPhoto(tenant);

                  return (
                    <button
                      type="button"
                      className="qk-explore-demo-card"
                      key={tenant.id}
                      onClick={() => setSelectedTenant(tenant)}
                      aria-label={`Lihat tenant ${tenant.name}`}
                    >
                      <span className="qk-explore-demo-card__top">
                        {photo ? (
                          <LandingAssetImage
                            src={photo}
                            alt=""
                            className="qk-explore-demo-card__image"
                            fallback={
                              <span className="qk-explore-demo-card__fallback">
                                {tenant.category}
                              </span>
                            }
                          />
                        ) : (
                          <span className="qk-explore-demo-card__fallback">
                            {tenant.category}
                          </span>
                        )}
                        <strong>{tenant.name}</strong>
                        <Badge tone={status.tone}>{status.label}</Badge>
                      </span>
                      <span className="qk-explore-demo-card__stats">
                        <span>
                          <small>ANTREAN</small>
                          <strong>{tenant.queueCount} pesanan</strong>
                        </span>
                        <span>
                          <small>estimasi</small>
                          <strong>± {tenant.estimatedWaitMinutes}′</strong>
                        </span>
                      </span>
                      <span className="qk-explore-demo-card__action">
                        View tenant <span aria-hidden="true">→</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="qk-explore-empty">Belum ada tenant yang buka.</p>
            )}
          </section>
        </div>
      </main>
      <LandingFooter />
      <TenantOverviewModal
        tenant={selectedTenant}
        isOpen={selectedTenant !== null}
        onClose={() => setSelectedTenant(null)}
      />
    </div>
  );
}
