import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../app/routes";

export function LandingHowItWorksSection() {
  return (
    <section
      id="cara-kerja"
      className="qk-landing-steps"
      aria-labelledby="cara-kerja-heading"
    >
      <div className="qk-landing-container">
        <div className="qk-landing-section-head">
          <h2 id="cara-kerja-heading" className="qk-landing-section-head__title">
            Cara Kerja
          </h2>
          <p className="qk-landing-section-head__subtitle">
            Dari cek antrean sampai menentukan tenant, semuanya{" "}
            <em>
              <strong>lebih praktis.</strong>
            </em>
          </p>
        </div>

        <div className="qk-steps-grid">
          <article className="qk-step-card qk-step-card--plum">
            <div className="qk-step-card__top">
              <span className="qk-step-card__badge qk-step-card__badge--plum">
                01
              </span>
              <span className="qk-step-card__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="10" cy="8.5" r="3.25" fill="#5B1D42" />
                  <path
                    d="M4.5 18.25C4.5 15.35 6.96 13.25 10 13.25C11.45 13.25 12.76 13.73 13.75 14.52"
                    stroke="#5B1D42"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="17.25" cy="16.5" r="3.5" fill="#5B1D42" />
                  <path
                    d="M15.85 16.55L16.85 17.5L18.75 15.6"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <h3 className="qk-step-card__title">Login</h3>
            <p className="qk-step-card__description">
              Masuk dengan akunmu untuk mulai melihat informasi antrean kantin.
            </p>
            <div className="qk-step-card__bar qk-step-card__bar--purple qk-step-card__bar--sm" />
          </article>

          <article className="qk-step-card qk-step-card--lavender">
            <div className="qk-step-card__top">
              <span className="qk-step-card__badge qk-step-card__badge--lavender">
                02
              </span>
              <span className="qk-step-card__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4.5 9.5H7.25M3.5 13H6.75M5 16.5H7.75"
                    stroke="#8E3EA3"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <circle cx="14" cy="12" r="6.75" stroke="#5B1D42" strokeWidth="1.8" />
                  <path
                    d="M14 8.75V12.25L16.5 13.75"
                    stroke="#5B1D42"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <h3 className="qk-step-card__title">Cek Antrean</h3>
            <p className="qk-step-card__description">
              Lihat kondisi antrean dan estimasi waktu tunggu setiap tenant.
            </p>
            <div className="qk-step-card__bar qk-step-card__bar--purple qk-step-card__bar--md" />
          </article>

          <article className="qk-step-card qk-step-card--blue">
            <div className="qk-step-card__top">
              <span className="qk-step-card__badge qk-step-card__badge--blue">
                03
              </span>
              <span className="qk-step-card__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4.5 6.5H19.5L20.5 10.5H3.5L4.5 6.5Z"
                    fill="#1E5FA8"
                  />
                  <path
                    d="M5.5 10.5V18.5H18.5V10.5"
                    stroke="#1E5FA8"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <rect x="9.5" y="13" width="5" height="5.5" rx="0.75" fill="#1E5FA8" />
                </svg>
              </span>
            </div>

            <h3 className="qk-step-card__title">Bandingkan Tenant</h3>
            <p className="qk-step-card__description">
              Tentukan tenant yang paling sesuai dengan waktumu, lalu berangkat.
            </p>
            <div className="qk-step-card__bar qk-step-card__bar--blue qk-step-card__bar--lg" />
          </article>
        </div>

        <div className="qk-cta-banner">
          <div className="qk-cta-banner__copy">
            <h3 className="qk-cta-banner__title">
              Siap cek antrean sebelum berangkat?
            </h3>
            <p className="qk-cta-banner__subtitle">
              Hemat waktu istirahatmu, cek kondisi antrean kantin sekarang.
            </p>
          </div>

          <Link to={APP_ROUTES.studentLogin} className="qk-cta-banner__btn">
            <span>Login Sekarang</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 17L17 7M17 7H9M17 7V15"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
