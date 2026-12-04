import { LandingAssetImage } from "./LandingAssetImage";
import { LANDING_ASSETS } from "./landingAssets";

export function LandingAboutSection() {
  return (
    <section
      id="apa-itu-queueku"
      className="qk-landing-about"
      aria-labelledby="apa-itu-queueku-heading"
    >
      <div className="qk-landing-container qk-landing-about__grid">
        <div className="qk-landing-about__content">
          <div className="qk-landing-about__header">
            <div className="qk-landing-about__eyebrow-row">
              <p className="qk-landing-about__eyebrow">KENALIN, KYUKYUUU!</p>
              <LandingAssetImage
                src={LANDING_ASSETS.purpleFawn.src}
                alt={LANDING_ASSETS.purpleFawn.alt}
                className="qk-landing-about__fawn"
                fallback={null}
              />
            </div>

            <h2 id="apa-itu-queueku-heading" className="qk-landing-about__title">
              Apa itu QueueKu?
            </h2>
          </div>

          <p className="qk-landing-about__description">
            QueueKu adalah platform berbasis website yang membantu mahasiswa
            Fasilkom UI memantau kondisi antrean kantin dengan mudah. Lihat
            jumlah pesanan, ketahui estimasi waktu tunggu, dan bandingkan
            kondisi berbagai tenant sebelum memutuskan untuk membeli makanan.
          </p>

          <div className="qk-landing-about__ribbon-wrap" aria-hidden="true">
            <LandingAssetImage
              src={LANDING_ASSETS.purpleRibbon.src}
              alt={LANDING_ASSETS.purpleRibbon.alt}
              className="qk-landing-about__ribbon"
              fallback={null}
            />
          </div>
        </div>

        <div className="qk-landing-about__visual">
          <div className="qk-about-showcase">
            <div className="qk-about-showcase__circle-pink" aria-hidden="true" />
            <div className="qk-about-showcase__circle-blue" aria-hidden="true" />

            <div className="qk-about-card">
              <h3 className="qk-about-card__title">Pilih tenant tercocok</h3>

              <div className="qk-about-card__compare-bar">
                <span className="qk-about-card__compare-icon" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <circle cx="11" cy="11" r="6.75" stroke="#5B1D42" strokeWidth="2" />
                    <path
                      d="M16 16L20.25 20.25"
                      stroke="#5B1D42"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="qk-about-card__compare-text">
                  Bandingkan antrian tenant
                </span>
              </div>

              <div className="qk-about-card__metrics">
                <div className="qk-about-metric qk-about-metric--plum">
                  <span className="qk-about-metric__label">Antrian</span>
                  <div className="qk-about-metric__value">
                    <strong>06</strong>
                    <span>pesanan</span>
                  </div>
                </div>

                <div className="qk-about-metric qk-about-metric--blue">
                  <span className="qk-about-metric__label">Waktu Tunggu</span>
                  <div className="qk-about-metric__value">
                    <strong>17</strong>
                    <span>menit</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
