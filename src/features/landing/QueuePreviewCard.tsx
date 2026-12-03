import { useState } from "react";
import { LandingAssetImage } from "./LandingAssetImage";
import { LANDING_ASSETS } from "./landingAssets";

interface PreviewTenant {
  id: string;
  name: string;
  orders: number;
  hours: string;
  status: "SEPI" | "SEDANG";
  estimateMinutes: number;
  imageSrc: string;
  imageAlt: string;
  accentBg: string;
  accentDish: string;
}

const PREVIEW_TENANTS: PreviewTenant[] = [
  {
    id: "ayam-tulang-lunak",
    name: "Ayam Tulang Lunak",
    orders: 6,
    hours: "Buka 09.00–16.00",
    status: "SEPI",
    estimateMinutes: 5,
    imageSrc: LANDING_ASSETS.foodAyamTulangLunak.src,
    imageAlt: LANDING_ASSETS.foodAyamTulangLunak.alt,
    accentBg: "#F3EFE4",
    accentDish: "#D58936",
  },
  {
    id: "ayam-kpk",
    name: "Ayam KPK",
    orders: 14,
    hours: "Buka 10.00–17.00",
    status: "SEDANG",
    estimateMinutes: 12,
    imageSrc: LANDING_ASSETS.foodAyamKpk.src,
    imageAlt: LANDING_ASSETS.foodAyamKpk.alt,
    accentBg: "#F6EAE6",
    accentDish: "#B94832",
  },
];

function DishThumbFallback({ bg, dish }: { bg: string; dish: string }) {
  return (
    <svg
      className="qk-preview-tenant__thumb"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="10" fill={bg} />
      <circle cx="24" cy="25" r="14" fill="#FFFFFF" />
      <circle cx="21" cy="24" r="6.5" fill={dish} />
      <circle cx="28" cy="27" r="4.5" fill="#F2C879" />
      <circle cx="27" cy="20" r="3" fill="#63A355" />
    </svg>
  );
}

/**
 * Interactive "QueueKu · Antrean Kantin" preview card rendered in code,
 * using image assets for each tenant's food thumbnail.
 */
export function QueuePreviewCard() {
  const [mode, setMode] = useState<"dine-in" | "takeaway">("dine-in");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const visibleTenants = PREVIEW_TENANTS.filter((tenant) =>
    tenant.name.toLowerCase().includes(normalizedQuery)
  );

  return (
    <div className="qk-preview-card" role="region" aria-label="QueueKu Antrean Kantin">
      <div className="qk-preview-card__chrome">
        <div className="qk-preview-card__dots" aria-hidden="true">
          <span className="qk-preview-card__dot qk-preview-card__dot--pink" />
          <span className="qk-preview-card__dot qk-preview-card__dot--lavender" />
          <span className="qk-preview-card__dot qk-preview-card__dot--white" />
        </div>
        <span className="qk-preview-card__chrome-title">QueueKu · Antrean Kantin</span>
      </div>

      <div className="qk-preview-card__body">
        <h2 className="qk-preview-card__heading">Cari waktu makan terbaikmu.</h2>
        <p className="qk-preview-card__subtext">Pantau antrean tenant kantin Fasilkom UI.</p>

        <label className="qk-preview-card__search-label">
          <span className="qk-sr-only">Cari tenant</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari tenant..."
            className="qk-preview-card__search"
          />
        </label>

        <div className="qk-preview-card__tabs" role="tablist" aria-label="Mode layanan">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "dine-in"}
            className={`qk-preview-card__tab ${
              mode === "dine-in" ? "qk-preview-card__tab--active" : ""
            }`}
            onClick={() => setMode("dine-in")}
          >
            Dine-in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "takeaway"}
            className={`qk-preview-card__tab ${
              mode === "takeaway" ? "qk-preview-card__tab--active" : ""
            }`}
            onClick={() => setMode("takeaway")}
          >
            Takeaway
          </button>
        </div>

        <p className="qk-preview-card__section-label">TENANT OVERVIEW</p>

        <div className="qk-preview-card__list">
          {visibleTenants.map((tenant) => {
            const estimate =
              mode === "takeaway" ? Math.max(3, tenant.estimateMinutes - 2) : tenant.estimateMinutes;

            return (
              <div key={tenant.id} className="qk-preview-tenant">
                <div className="qk-preview-tenant__left">
                  <LandingAssetImage
                    src={tenant.imageSrc}
                    alt={tenant.imageAlt}
                    className="qk-preview-tenant__thumb"
                    fallback={
                      <DishThumbFallback bg={tenant.accentBg} dish={tenant.accentDish} />
                    }
                  />
                  <div>
                    <div className="qk-preview-tenant__name">{tenant.name}</div>
                    <div className="qk-preview-tenant__meta">
                      {tenant.orders} pesanan · {tenant.hours}
                    </div>
                  </div>
                </div>

                <div className="qk-preview-tenant__right">
                  <span
                    className={`qk-preview-tenant__pill ${
                      tenant.status === "SEPI"
                        ? "qk-preview-tenant__pill--sepi"
                        : "qk-preview-tenant__pill--sedang"
                    }`}
                  >
                    {tenant.status}
                  </span>
                  <div className="qk-preview-tenant__estimate">
                    <strong>± {estimate}&apos;</strong>
                    <span>estimasi</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
