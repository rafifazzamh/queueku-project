import { useId, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../app/routes";
import "./AuthCardLayout.css";

export function QueueKuBrandMark() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#5B1236" />
      <path
        d="M13 11L16.5 15.5C17.6 15 18.8 14.7 20 14.7C21.2 14.7 22.4 15 23.5 15.5L27 11L28.5 17.5C29.4 19 30 20.8 30 22.7C30 27.6 25.5 31 20 31C14.5 31 10 27.6 10 22.7C10 20.8 10.6 19 11.5 17.5L13 11Z"
        fill="#F7DCF2"
      />
      <circle cx="16.5" cy="22" r="1.6" fill="#5B1236" />
      <circle cx="23.5" cy="22" r="1.6" fill="#5B1236" />
      <circle cx="28" cy="27.5" r="5" fill="#FFFFFF" stroke="#8B2D86" strokeWidth="1.5" />
      <path d="M28 25V27.8L29.8 29" stroke="#5B1236" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export interface AuthCardLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthCardLayout({
  title,
  subtitle,
  children,
}: AuthCardLayoutProps) {
  const mainId = useId();
  const titleId = useId();

  return (
    <div className="qk-login-page">
      <a className="qk-skip-link" href={`#${mainId}`}>
        Lewati ke form login
      </a>

      <header>
        <Link to={APP_ROUTES.home} className="qk-login-brand">
          <img
            src="/assets/logo.svg"
            alt="QueueKu"
            className="qk-login-brand__image"
          />
        </Link>
      </header>

      <main id={mainId} className="qk-login-main" tabIndex={-1}>
        <section className="qk-login-card" aria-labelledby={titleId}>
          <h1 id={titleId} className="qk-login-card__title">
            {title}
          </h1>
          <p className="qk-login-card__subtitle">{subtitle}</p>

          {children}

          <Link to={APP_ROUTES.home} className="qk-login-back">
            ← Kembali ke Home
          </Link>
        </section>
      </main>
    </div>
  );
}
