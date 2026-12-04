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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect
                  x="6"
                  y="4.5"
                  width="12"
                  height="15"
                  rx="2.5"
                  stroke="#8E3EA3"
                  strokeWidth="1.8"
                />
                <path
                  d="M9.5 8.5H14.5M9.5 15.5H14.5"
                  stroke="#8E3EA3"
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8.25" stroke="#2D74C4" strokeWidth="1.8" />
                <path
                  d="M12 7.75V12L14.75 13.75"
                  stroke="#2D74C4"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="qk-feature-card__title">Estimasi Waktu Tunggu</h3>
            <p className="qk-feature-card__description">
              Ketahui perkiraan waktu untuk pesanan dine-in maupun takeaway.
            </p>
          </article>

          <article className="qk-feature-card">
            <span className="qk-feature-card__icon qk-feature-card__icon--pink" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect
                  x="7"
                  y="8.5"
                  width="3.75"
                  height="9.5"
                  rx="1"
                  stroke="#B94C86"
                  strokeWidth="1.8"
                />
                <rect
                  x="13.25"
                  y="11.5"
                  width="3.75"
                  height="6.5"
                  rx="1"
                  stroke="#B94C86"
                  strokeWidth="1.8"
                />
                <path
                  d="M5 18H19"
                  stroke="#B94C86"
                  strokeWidth="1.8"
                  strokeLinecap="round"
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
          <Link to={APP_ROUTES.queues} className="qk-features-footer__btn">
            Explore Features
          </Link>
        </div>
      </div>
    </section>
  );
}
