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
          <article className="qk-step-card">
            <div className="qk-step-card__top">
              <span className="qk-step-card__badge qk-step-card__badge--plum">
                01
              </span>
              <span className="qk-step-card__icon" aria-hidden="true">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                  <circle cx="10" cy="7.25" r="3.6" fill="#5B1D42" />
                  <path
                    d="M3 18.75C3 15.3 6.1 12.9 10 12.9C13.9 12.9 17 15.3 17 18.75C17 19.16 16.66 19.5 16.25 19.5H3.75C3.34 19.5 3 19.16 3 18.75Z"
                    fill="#5B1D42"
                  />
                  <circle
                    cx="17.3"
                    cy="16.8"
                    r="4.4"
                    fill="#5B1D42"
                    stroke="#FBF6FC"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M15.55 16.85L16.75 18.05L19.1 15.65"
                    stroke="#FFFFFF"
                    strokeWidth="1.75"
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

          <article className="qk-step-card">
            <div className="qk-step-card__top">
              <span className="qk-step-card__badge qk-step-card__badge--lavender">
                02
              </span>
              <span className="qk-step-card__icon" aria-hidden="true">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M16.8 7.5C15.35 5.38 12.92 4 10.15 4C5.73 4 2.15 7.58 2.15 12C2.15 16.42 5.73 20 10.15 20C12.55 20 14.7 18.94 16.17 17.27"
                    stroke="#9844A7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10.15 7.75V12.25L13.1 14.6"
                    stroke="#9844A7"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16.75 10.5H21.75M16.75 13.25H19.75M16.75 16H18.5"
                    stroke="#9844A7"
                    strokeWidth="2"
                    strokeLinecap="round"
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

          <article className="qk-step-card">
            <div className="qk-step-card__top">
              <span className="qk-step-card__badge qk-step-card__badge--blue">
                03
              </span>
              <span className="qk-step-card__icon" aria-hidden="true">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="4.5"
                    y="4.25"
                    width="15"
                    height="3.25"
                    rx="0.6"
                    stroke="#1565C0"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.5 7.5V10C4.5 11.38 5.62 12.5 7 12.5C8.38 12.5 9.5 11.38 9.5 10C9.5 11.38 10.62 12.5 12 12.5C13.38 12.5 14.5 11.38 14.5 10C14.5 11.38 15.62 12.5 17 12.5C18.38 12.5 19.5 11.38 19.5 10V7.5"
                    stroke="#1565C0"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.25 12V19.5H18.75V12"
                    stroke="#1565C0"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.75 19.5V15.25H14.25V19.5"
                    stroke="#1565C0"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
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
