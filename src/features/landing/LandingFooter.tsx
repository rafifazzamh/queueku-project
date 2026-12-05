import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../app/routes";
import { LANDING_ASSETS } from "./landingAssets";

export function LandingFooter() {
  return (
    <footer className="qk-landing-footer">
      <div className="qk-landing-container">
        <div className="qk-landing-footer__top">
          <div className="qk-landing-footer__brand">
            <Link to={APP_ROUTES.home} className="qk-landing-footer__logo-link">
              <img
                src={LANDING_ASSETS.navLogo.src}
                alt={LANDING_ASSETS.navLogo.alt}
                className="qk-landing-footer__logo"
              />
              <span className="qk-landing-footer__tagline">Check the Queue</span>
            </Link>
            <p className="qk-landing-footer__desc">
              Cek antrean kantin Fasilkom UI sebelum berangkat.
            </p>
          </div>

          <nav className="qk-landing-footer__col" aria-label="Explore">
            <h3 className="qk-landing-footer__heading">EXPLORE</h3>
            <ul className="qk-landing-footer__links">
              <li>
                <Link to={APP_ROUTES.home}>Home</Link>
              </li>
              <li>
                <Link to={APP_ROUTES.explore}>Explore Features</Link>
              </li>
              <li>
                <Link to={`${APP_ROUTES.home}#faq`}>FAQ</Link>
              </li>
            </ul>
          </nav>

          <div className="qk-landing-footer__col">
            <h3 className="qk-landing-footer__heading">GET STARTED</h3>
            <p className="qk-landing-footer__cta-text">
              Ready to <strong>check the queue</strong>?
            </p>
            <Link to={APP_ROUTES.studentLogin} className="qk-landing-footer__btn">
              <span>Login Sekarang</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 17L17 7M17 7H9M17 7V15"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        <div className="qk-landing-footer__bottom">
          <span>© 2026 QueueKu. Made for Fasilkom UI students.</span>
          <span>A smarter way to plan your break.</span>
        </div>
      </div>
    </footer>
  );
}
