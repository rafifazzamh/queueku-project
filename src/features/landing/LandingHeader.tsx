import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../app/routes";
import { LandingAssetImage } from "./LandingAssetImage";
import { LANDING_ASSETS } from "./landingAssets";

function NavLogoFallback() {
  return (
    <svg
      className="qk-landing-brand__icon-fallback"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#5A1D42" />
      <circle cx="20" cy="18" r="8" fill="#FCEFF6" fillOpacity="0.18" />
      <path
        d="M14.5 13.5L17 17.5C18 16.9 19 16.6 20 16.6C21 16.6 22 16.9 23 17.5L25.5 13.5C26.1 12.6 27.4 13.2 27.1 14.3L25.8 19.6C26.5 20.8 26.8 22.1 26.8 23.5C26.8 27.4 23.8 30 20 30C16.2 30 13.2 27.4 13.2 23.5C13.2 22.1 13.5 20.8 14.2 19.6L12.9 14.3C12.6 13.2 13.9 12.6 14.5 13.5Z"
        fill="#E5B7D2"
      />
      <circle cx="17.8" cy="22.4" r="1.15" fill="#461332" />
      <circle cx="22.2" cy="22.4" r="1.15" fill="#461332" />
      <circle cx="26.5" cy="27.2" r="5.2" fill="#FFFFFF" stroke="#5A1D42" strokeWidth="1.4" />
      <path
        d="M26.5 24.7V27.3L28.2 28.2"
        stroke="#5A1D42"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navId = useId();

  return (
    <header className="qk-landing-header">
      <div className="qk-landing-container qk-landing-header__inner">
        <Link
          to={APP_ROUTES.home}
          className="qk-landing-brand"
          onClick={() => setMenuOpen(false)}
        >
          <LandingAssetImage
            src={LANDING_ASSETS.navLogo.src}
            alt={LANDING_ASSETS.navLogo.alt}
            className="qk-landing-brand__image"
            fallback={<NavLogoFallback />}
          />
          {LANDING_ASSETS.navLogo.showWordmark && (
            <span className="qk-landing-brand__wordmark">
              Queue<span className="qk-landing-brand__wordmark-accent">Ku</span>
            </span>
          )}
        </Link>

        <button
          type="button"
          className="qk-landing-nav-toggle"
          aria-expanded={menuOpen}
          aria-controls={navId}
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {menuOpen ? (
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>

        <nav
          id={navId}
          aria-label="Navigasi landing"
          className={`qk-landing-nav ${menuOpen ? "qk-landing-nav--open" : ""}`}
        >
          <Link
            to={APP_ROUTES.home}
            className="qk-landing-nav__link"
            onClick={() => setMenuOpen(false)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3.75 10.5L12 3.75L20.25 10.5V19.5C20.25 20.1213 19.7463 20.625 19.125 20.625H14.625V14.625H9.375V20.625H4.875C4.25368 20.625 3.75 20.1213 3.75 19.5V10.5Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Home</span>
          </Link>

          <Link
            to={APP_ROUTES.explore}
            className="qk-landing-nav__link"
            onClick={() => setMenuOpen(false)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.75" stroke="currentColor" strokeWidth="1.75" />
              <path
                d="M16 16L20.25 20.25"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <span>Explore Features</span>
          </Link>

          <Link
            to={APP_ROUTES.studentLogin}
            className="qk-landing-nav__cta"
            onClick={() => setMenuOpen(false)}
          >
            <span>Login Sekarang</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 17L17 7M17 7H9M17 7V15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </nav>
      </div>
    </header>
  );
}
