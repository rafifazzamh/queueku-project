import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../app/routes";

export function LandingFeaturesSection() {
  return (
    <section
      id="fitur-queueku"
      className="qk-landing-features"
      aria-labelledby="fitur-queueku-heading"
    >
      <div className="qk-landing-container">
        <div className="qk-landing-section-head">
          <h2 id="fitur-queueku-heading" className="qk-landing-section-head__title">
            Fitur QueueKu
          </h2>
          <p className="qk-landing-section-head__subtitle">
            <em>
              <strong>Semua</strong>
            </em>{" "}
            informasi yang kamu butuhkan sebelum berangkat ke kantin.
          </p>
        </div>

        <div className="qk-features-grid">
          <article className="qk-feature-card">
            <span className="qk-feature-card__icon qk-feature-card__icon--plum" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8.5 4.25H15.5"
                  stroke="#8A3B9E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <rect
                  x="6.5"
                  y="7"
                  width="11"
                  height="10"
                  rx="1.5"
                  stroke="#8A3B9E"
                  strokeWidth="1.8"
                />
                <path
                  d="M8.5 19.75H15.5"
                  stroke="#8A3B9E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <h3 className="qk-feature-card__title">Pantau Antrean</h3>
            <p className="qk-feature-card__description">
              Lihat jumlah pesanan di setiap tenant tanpa harus datang ke kantin
              terlebih dahulu.
            </p>
          </article>

          <article className="qk-feature-card">
            <span className="qk-feature-card__icon qk-feature-card__icon--blue" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8.5" stroke="#377FD2" strokeWidth="1.8" />
                <path
                  d="M12 7.25V12L15.25 14.25"
                  stroke="#377FD2"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="qk-feature-card__title">Estimasi Waktu Tunggu</h3>
            <p className="qk-feature-card__description">
              Ketahui perkiraan waktu antrean dari jumlah pesanan yang sedang diproses.
            </p>
          </article>

          <article className="qk-feature-card">
            <span className="qk-feature-card__icon qk-feature-card__icon--pink" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6.75 18.5V10.5H10.75V18.5"
                  stroke="#A8467B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.25 18.5V6H17.25V18.5"
                  stroke="#A8467B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="qk-feature-card__title">Tenant Overview</h3>
            <p className="qk-feature-card__description">
              Kenali setiap tenant dan bandingkan kondisinya sebelum menentukan
              pilihan.
            </p>
          </article>
        </div>

        <div className="qk-features-footer">
          <Link to={APP_ROUTES.explore} className="qk-features-footer__btn">
            Explore Features
          </Link>
        </div>
      </div>
    </section>
  );
}
