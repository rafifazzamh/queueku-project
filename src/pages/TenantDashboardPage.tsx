import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../app/routes";
import { Badge, Button, Input, type BadgeTone } from "../components/ui";
import {
  getMockSession,
  getMockTenantById,
  getMockTenants,
  setMockSession,
  updateMockTenant,
} from "../data/storage";
import { getQueueLoadLevel, type QueueLoadLevel, type TenantProfile } from "../data/types";
import { LANDING_ASSETS } from "../features/landing/landingAssets";
import { TimeStepperField } from "../features/tenant-dashboard/TimeStepperField";
import "./TenantDashboardPage.css";

const MAX_NAME_LENGTH = 50;
const MIN_NAME_LENGTH = 3;
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

const QUEUE_BADGE_MAP: Record<QueueLoadLevel, { label: string; tone: BadgeTone }> = {
  quiet: { label: "SEPI", tone: "success" },
  moderate: { label: "SEDANG", tone: "warning" },
  busy: { label: "RAMAI", tone: "danger" },
  closed: { label: "TUTUP", tone: "neutral" },
};

interface UndoSnapshot {
  dineInCount: number;
  takeAwayCount: number;
  message: string;
}

function resolveInitialTenant(): TenantProfile {
  const session = getMockSession();
  const fromSession = session?.tenantId ? getMockTenantById(session.tenantId) : undefined;
  return fromSession ?? getMockTenants()[0];
}

function computeEstimatedWaitMinutes(
  dineInCount: number,
  takeAwayCount: number,
  avgDineIn: number,
  avgTakeAway: number
): number {
  if (dineInCount + takeAwayCount <= 0) {
    return 0;
  }
  return Math.max(0, Math.round(dineInCount * avgDineIn + takeAwayCount * avgTakeAway));
}

function formatUpdatedAt(isoTimestamp: string): string {
  const timestamp = Date.parse(isoTimestamp);
  if (Number.isNaN(timestamp)) {
    return "Baru saja";
  }
  const diffMinutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
  if (diffMinutes < 1) {
    return "Baru saja";
  }
  if (diffMinutes < 60) {
    return `Diperbarui ${diffMinutes} menit yang lalu`;
  }
  const diffHours = Math.floor(diffMinutes / 60);
  return `Diperbarui ${diffHours} jam yang lalu`;
}

export function TenantDashboardPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [tenant, setTenant] = useState<TenantProfile>(() => resolveInitialTenant());

  // Profile form draft state
  const [nameDraft, setNameDraft] = useState(tenant.name);
  const [photoDraft, setPhotoDraft] = useState(tenant.photoUrl ?? "");
  const [nameError, setNameError] = useState<string | undefined>();
  const [photoError, setPhotoError] = useState<string | undefined>();
  const [profileToast, setProfileToast] = useState<string | undefined>();

  // Queue state & inline feedback
  const dineInCount = tenant.dineInCount ?? tenant.queueCount;
  const takeAwayCount = tenant.takeAwayCount ?? 0;
  const [undoSnapshot, setUndoSnapshot] = useState<UndoSnapshot | null>(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  // Average wait-time draft state
  const [avgDineInDraft, setAvgDineInDraft] = useState(tenant.avgDineInMinutes ?? 5);
  const [avgTakeAwayDraft, setAvgTakeAwayDraft] = useState(tenant.avgTakeAwayMinutes ?? 5);
  const [timeSavedMessage, setTimeSavedMessage] = useState<string | undefined>();

  const isProfileIncomplete =
    tenant.name.trim().length < MIN_NAME_LENGTH || !tenant.photoUrl;
  const isWaitTimeUnset =
    (tenant.avgDineInMinutes ?? 0) <= 0 && (tenant.avgTakeAwayMinutes ?? 0) <= 0;

  const loadLevel = getQueueLoadLevel(tenant);
  const statusBadge = QUEUE_BADGE_MAP[loadLevel];

  function applyTenantPatch(patch: Partial<Omit<TenantProfile, "id" | "slug">>) {
    const updatedList = updateMockTenant(tenant.id, patch);
    const updated = updatedList.find((item) => item.id === tenant.id);
    if (updated) {
      setTenant(updated);
    }
  }

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    if (!ALLOWED_PHOTO_TYPES.has(file.type)) {
      setPhotoError("Format foto tidak didukung. Gunakan JPG, PNG, atau WebP.");
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError("Ukuran foto melebihi 2 MB. Pilih foto yang lebih kecil.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoDraft(reader.result);
        setPhotoError(undefined);
        setProfileToast(undefined);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = nameDraft.trim();

    if (trimmedName.length < MIN_NAME_LENGTH || trimmedName.length > MAX_NAME_LENGTH) {
      setNameError("Nama tenant wajib diisi / 3 sampai 50 karakter");
      setProfileToast(undefined);
      return;
    }

    setNameError(undefined);
    setPhotoError(undefined);
    applyTenantPatch({
      name: trimmedName,
      photoUrl: photoDraft || undefined,
    });
    setProfileToast("Profil tenant berhasil disimpan.");
  }

  function handleAdjustOrder(type: "dine-in" | "takeaway", adjustment: 1 | -1) {
    const nextDineIn =
      type === "dine-in" ? dineInCount + adjustment : dineInCount;
    const nextTakeAway =
      type === "takeaway" ? takeAwayCount + adjustment : takeAwayCount;
    if (nextDineIn < 0 || nextTakeAway < 0) {
      return;
    }

    const nextTotal = nextDineIn + nextTakeAway;
    const orderTypeLabel = type === "dine-in" ? "Dine-in" : "Take away";

    setUndoSnapshot({
      dineInCount,
      takeAwayCount,
      message: `Pesanan ${orderTypeLabel} ${
        adjustment === 1 ? "ditambahkan." : "dikurangi."
      }`,
    });
    setConfirmClearOpen(false);

    applyTenantPatch({
      isOpen: adjustment === 1 ? true : tenant.isOpen,
      dineInCount: nextDineIn,
      takeAwayCount: nextTakeAway,
      queueCount: nextTotal,
      estimatedWaitMinutes: computeEstimatedWaitMinutes(
        nextDineIn,
        nextTakeAway,
        tenant.avgDineInMinutes ?? 5,
        tenant.avgTakeAwayMinutes ?? 5
      ),
    });
  }

  function handleUndoOrder() {
    if (!undoSnapshot) {
      return;
    }
    const restoredTotal = undoSnapshot.dineInCount + undoSnapshot.takeAwayCount;
    applyTenantPatch({
      dineInCount: undoSnapshot.dineInCount,
      takeAwayCount: undoSnapshot.takeAwayCount,
      queueCount: restoredTotal,
      estimatedWaitMinutes: computeEstimatedWaitMinutes(
        undoSnapshot.dineInCount,
        undoSnapshot.takeAwayCount,
        tenant.avgDineInMinutes ?? 5,
        tenant.avgTakeAwayMinutes ?? 5
      ),
    });
    setUndoSnapshot(null);
  }

  function handleConfirmClearQueue() {
    setUndoSnapshot(null);
    setConfirmClearOpen(false);
    applyTenantPatch({
      dineInCount: 0,
      takeAwayCount: 0,
      queueCount: 0,
      estimatedWaitMinutes: 0,
    });
  }

  function handleSaveTimeSettings() {
    applyTenantPatch({
      avgDineInMinutes: avgDineInDraft,
      avgTakeAwayMinutes: avgTakeAwayDraft,
      estimatedWaitMinutes: computeEstimatedWaitMinutes(
        dineInCount,
        takeAwayCount,
        avgDineInDraft,
        avgTakeAwayDraft
      ),
    });
    setTimeSavedMessage(
      `Rata-rata waktu berhasil disimpan (Dine-in ${avgDineInDraft} menit, Take Away ${avgTakeAwayDraft} menit)`
    );
  }

  function handleLogout() {
    setMockSession(null);
    navigate(APP_ROUTES.tenantLogin);
  }

  return (
    <div className="qk-td-page">
      <a className="qk-skip-link" href="#tenant-dashboard-main">
        Lewati ke dashboard tenant
      </a>

      <header className="qk-td-topbar">
        <div className="qk-td-topbar__inner">
          <Link to={APP_ROUTES.home} className="qk-td-brand">
            <img
              src={LANDING_ASSETS.navLogo.src}
              alt={LANDING_ASSETS.navLogo.alt}
            />
          </Link>

          <nav className="qk-td-nav" aria-label="Navigasi tenant">
            <Link
              to={APP_ROUTES.tenantDashboard}
              className="qk-td-nav__link qk-td-nav__link--active"
              aria-current="page"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="4"
                  y="4"
                  width="7"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <rect
                  x="13"
                  y="4"
                  width="7"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <rect
                  x="4"
                  y="13"
                  width="7"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <rect
                  x="13"
                  y="13"
                  width="7"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
              <span>Dashboard Tenant</span>
            </Link>
            <Link to={APP_ROUTES.home} className="qk-td-nav__link">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m3.75 10.5 8.25-6.75 8.25 6.75v8.625c0 .62-.5 1.125-1.125 1.125h-4.5v-6h-5.25v6h-4.5A1.125 1.125 0 0 1 3.75 19.125V10.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Home</span>
            </Link>
            <Link to={APP_ROUTES.explore} className="qk-td-nav__link">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle
                  cx="10.75"
                  cy="10.75"
                  r="6.75"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m16 16 4.25 4.25"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span>Explore Features</span>
            </Link>
          </nav>

          <Button
            variant="secondary"
            className="qk-td-profile"
            aria-label="Keluar dari akun tenant"
            title="Keluar"
            onClick={handleLogout}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="12" cy="7.5" r="4.25" />
              <path d="M3.5 20.25c0-4.2 3.8-7 8.5-7s8.5 2.8 8.5 7v.25h-17v-.25Z" />
            </svg>
          </Button>
        </div>
      </header>

      <div className="qk-td-container">
        <main id="tenant-dashboard-main" tabIndex={-1}>
          <h1 className="qk-td-heading">Dashboard Tenant</h1>
          <p className="qk-td-subtitle">
            Perbarui antrean dengan cepat agar estimasi di Halaman Antrean Kantin selalu akurat
          </p>

          {(isProfileIncomplete || isWaitTimeUnset) && (
            <div
              className={`qk-td-alerts ${
                isProfileIncomplete && isWaitTimeUnset ? "qk-td-alerts--two" : ""
              }`}
            >
              {isProfileIncomplete ? (
                <div className="qk-td-alert qk-td-alert--warning" role="status">
                  <span className="qk-td-alert__icon" aria-hidden="true">
                    !
                  </span>
                  <span>
                    Profil tenant belum lengkap. Isi nama dan foto tenant agar mahasiswa mudah mengenali tenant Anda.
                  </span>
                </div>
              ) : null}

              {isWaitTimeUnset ? (
                <div className="qk-td-alert qk-td-alert--error" role="status">
                  <span className="qk-td-alert__icon" aria-hidden="true">
                    !
                  </span>
                  <span>
                    Rata-rata waktu belum diatur. Estimasi waktu tunggu belum bisa ditampilkan ke mahasiswa.
                  </span>
                </div>
              ) : null}
            </div>
          )}

          <div className="qk-td-grid">
            {/* Left Column: Edit Profil Tenant */}
            <section className="qk-td-card" aria-labelledby="edit-profile-heading">
              <div className="qk-td-card__header">
                <div>
                  <h2 id="edit-profile-heading" className="qk-td-card__title">
                    Edit Profil Tenant
                  </h2>
                  <p className="qk-td-card__desc">
                    Nama dan foto ini akan tampil kepada mahasiswa di daftar antrean kantin.
                  </p>
                </div>
              </div>

              <form className="qk-td-form" onSubmit={handleSaveProfile} noValidate>
                <div>
                  <div className="qk-td-name-meta">
                    <span className="qk-sr-only">Panjang nama tenant</span>
                    <span style={{ marginLeft: "auto" }} className="qk-td-counter">
                      {nameDraft.length}/{MAX_NAME_LENGTH}
                    </span>
                  </div>
                  <Input
                    label="Nama Tenant"
                    name="tenantName"
                    maxLength={MAX_NAME_LENGTH}
                    placeholder="Kantin Bu Ani"
                    hint="Contoh: Kantin Bu Ani (3-50 karakter)"
                    value={nameDraft}
                    error={nameError}
                    onChange={(event) => {
                      setNameDraft(event.target.value);
                      if (nameError) {
                        setNameError(undefined);
                      }
                      if (profileToast) {
                        setProfileToast(undefined);
                      }
                    }}
                  />
                </div>

                <div>
                  <span className="qk-field__label" style={{ display: "block", marginBottom: "0.5rem" }}>
                    Foto Tenant
                  </span>
                  <div className="qk-td-photo-box">
                    <div className="qk-td-photo-preview">
                      {photoDraft ? (
                        <img src={photoDraft} alt={`Pratinjau ${nameDraft || "tenant"}`} />
                      ) : (
                        <span aria-hidden="true">+</span>
                      )}
                    </div>

                    <div className="qk-td-photo-info">
                      <p className="qk-td-photo-info__title">Pratinjau Foto Tenant</p>
                      <p className="qk-td-photo-info__hint">
                        Format JPG, PNG, atau WebP, maksimal 2 MB.
                      </p>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="qk-sr-only"
                        onChange={handlePhotoChange}
                      />

                      <div className="qk-td-photo-actions">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          {photoDraft ? "Ganti Foto" : "Unggah Foto"}
                        </Button>
                        {photoDraft ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setPhotoDraft("");
                              setPhotoError(undefined);
                            }}
                          >
                            Hapus
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  {photoError ? (
                    <div className="qk-td-error-box" role="alert" style={{ marginTop: "0.5rem" }}>
                      {photoError}
                    </div>
                  ) : null}
                </div>

                <Button type="submit" size="lg" fullWidth className="qk-td-btn-primary">
                  Simpan Profil
                </Button>

                {profileToast ? (
                  <div className="qk-td-toast" role="status" aria-live="polite">
                    {profileToast}
                  </div>
                ) : null}
              </form>
            </section>

            {/* Right Column */}
            <div className="qk-td-right-stack">
              {/* Update Antrean */}
              <section className="qk-td-card" aria-labelledby="update-queue-heading">
                <div className="qk-td-card__header">
                  <div>
                    <h2 id="update-queue-heading" className="qk-td-card__title">
                      Update Antrean
                    </h2>
                    <p className="qk-td-card__desc">
                      Ketuk setiap ada pesanan baru. Tersimpan otomatis.
                    </p>
                  </div>

                  <div className="qk-td-status-meta">
                    <Badge tone={statusBadge.tone}>{statusBadge.label}</Badge>
                    <span className="qk-td-updated-at">
                      Tersimpan · {formatUpdatedAt(tenant.updatedAt)}
                    </span>
                  </div>
                </div>

                <div className="qk-td-queue-summary">
                  <p className="qk-td-queue-summary__count">
                    {tenant.queueCount} pesanan dalam antrean
                  </p>
                  <p className="qk-td-queue-summary__split">
                    Dine-in: {dineInCount} · Takeaway: {takeAwayCount}
                  </p>
                </div>

                <div className="qk-td-queue-actions">
                  <div className="qk-td-queue-action-group">
                    <Button
                      size="lg"
                      className="qk-td-btn-primary qk-td-queue-action-btn"
                      onClick={() => handleAdjustOrder("dine-in", 1)}
                    >
                      + Dine-in
                    </Button>
                    <Button
                      variant="secondary"
                      size="lg"
                      className="qk-td-decrease-btn"
                      aria-label="Kurangi satu pesanan dine-in"
                      disabled={dineInCount === 0}
                      onClick={() => handleAdjustOrder("dine-in", -1)}
                    >
                      −
                    </Button>
                  </div>
                  <div className="qk-td-queue-action-group">
                    <Button
                      size="lg"
                      className="qk-td-btn-primary qk-td-queue-action-btn"
                      onClick={() => handleAdjustOrder("takeaway", 1)}
                    >
                      + Take Away
                    </Button>
                    <Button
                      variant="secondary"
                      size="lg"
                      className="qk-td-decrease-btn"
                      aria-label="Kurangi satu pesanan takeaway"
                      disabled={takeAwayCount === 0}
                      onClick={() => handleAdjustOrder("takeaway", -1)}
                    >
                      −
                    </Button>
                  </div>
                </div>

                <div className="qk-td-undo-row">
                  {undoSnapshot ? (
                    <div className="qk-td-undo-banner" role="status" aria-live="polite">
                      <span>{undoSnapshot.message}</span>
                      <Button
                        size="sm"
                        className="qk-td-btn-primary"
                        onClick={handleUndoOrder}
                      >
                        Urungkan
                      </Button>
                    </div>
                  ) : (
                    <span className="qk-td-updated-at">
                      Estimasi tunggu saat ini: {tenant.estimatedWaitMinutes} menit
                    </span>
                  )}

                  <Button
                    variant="secondary"
                    size="sm"
                    className="qk-td-clear-btn"
                    disabled={tenant.queueCount === 0}
                    onClick={() => setConfirmClearOpen(true)}
                  >
                    Kosongkan Antrean
                  </Button>
                </div>

                {confirmClearOpen ? (
                  <div className="qk-td-confirm-box" role="alertdialog" aria-label="Konfirmasi kosongkan antrean">
                    <span>
                      Kosongkan semua antrean? Semua pesanan aktif akan dihapus dan mahasiswa akan melihat antrean kosong.
                    </span>
                    <div className="qk-td-confirm-actions">
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={handleConfirmClearQueue}
                      >
                        Ya, Kosongkan
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setConfirmClearOpen(false)}
                      >
                        Batal
                      </Button>
                    </div>
                  </div>
                ) : null}
              </section>

              {/* Rata-Rata Waktu Antrean */}
              <section className="qk-td-card" aria-labelledby="avg-time-heading">
                <div className="qk-td-card__header">
                  <div>
                    <h2 id="avg-time-heading" className="qk-td-card__title">
                      Rata-Rata Waktu Antrean
                    </h2>
                    <p className="qk-td-card__desc">
                      Berapa lama biasanya satu pesanan selesai disiapkan? Estimasi untuk mahasiswa dihitung dari angka ini.
                    </p>
                  </div>
                </div>

                <div className="qk-td-time-grid">
                  <TimeStepperField
                    label="Estimasi Waktu - Dine-in"
                    value={avgDineInDraft}
                    onChange={(next) => {
                      setAvgDineInDraft(next);
                      setTimeSavedMessage(undefined);
                    }}
                  />
                  <TimeStepperField
                    label="Estimasi Waktu - Take Away"
                    value={avgTakeAwayDraft}
                    onChange={(next) => {
                      setAvgTakeAwayDraft(next);
                      setTimeSavedMessage(undefined);
                    }}
                  />
                </div>

                <div className="qk-td-time-footer">
                  <Button
                    size="md"
                    className="qk-td-btn-primary"
                    onClick={handleSaveTimeSettings}
                  >
                    Simpan Pengaturan
                  </Button>

                  {timeSavedMessage ? (
                    <div className="qk-td-toast" role="status" aria-live="polite">
                      {timeSavedMessage}
                    </div>
                  ) : null}
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
