import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../app/routes";
import { LandingAboutSection } from "./LandingAboutSection";
import { LandingAssetImage } from "./LandingAssetImage";
import { LandingFaqSection } from "./LandingFaqSection";
import { LandingFeaturesSection } from "./LandingFeaturesSection";
import { LandingHowItWorksSection } from "./LandingHowItWorksSection";
import { LANDING_ASSETS } from "./landingAssets";
import { QueuePreviewCard } from "./QueuePreviewCard";

function TimerIconFallback() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="13" r="8" stroke="#5A1D42" strokeWidth="1.75" />
      <path d="M12 9V13L14.8 14.5" stroke="#5A1D42" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M10 3H14" stroke="#5A1D42" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function LandingSections() {
  return (
    <>
      <section className="qk-landing-hero" aria-label="Pengenalan QueueKu">
        <div className="qk-landing-hero__blob" aria-hidden="true" />
        <div className="qk-landing-hero__wave" aria-hidden="true" />

        <div className="qk-landing-container qk-landing-hero__grid">
          <div className="qk-landing-hero__content">
            <h1 className="qk-landing-hero__title">
              Nggak perlu
              <span className="qk-landing-hero__title-accent">nunggu lama</span>
              buat cari makan.
            </h1>

            <p className="qk-landing-hero__subtitle">
              Yuk, cek kondisi antrean sebelum berangkat! Temukan tenant dengan
              waktu tunggu yang sesuai dengan jadwalmu.
            </p>

            <div className="qk-landing-hero__actions">
              <Link
                to={APP_ROUTES.studentLogin}
                className="qk-landing-btn qk-landing-btn--primary"
              >
                Login Sekarang
              </Link>
              <Link
                to={APP_ROUTES.explore}
                className="qk-landing-btn qk-landing-btn--secondary"
              >
                Lihat Fitur
              </Link>
            </div>
          </div>

          <div className="qk-landing-hero__visual">
            <div className="qk-landing-hero__card-slot">
              <QueuePreviewCard />
            </div>

            <div className="qk-landing-hero__badge-slot">
              <div className="qk-rencanakan-badge">
                <span className="qk-rencanakan-badge__icon">
                  <LandingAssetImage
                    src={LANDING_ASSETS.timerIcon.src}
                    alt={LANDING_ASSETS.timerIcon.alt}
                    className="qk-rencanakan-badge__icon-img"
                    fallback={<TimerIconFallback />}
                  />
                </span>
                <div className="qk-rencanakan-badge__text">
                  <strong>Rencanakan</strong>
                  <span>Tepat Waktu</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LandingAboutSection />
      <LandingFeaturesSection />
      <LandingHowItWorksSection />
      <LandingFaqSection />
    </>
  );
}
