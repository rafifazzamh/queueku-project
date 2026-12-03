import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../app/routes";
import { Button, Input, getButtonClassName } from "../components/ui";
import { setMockSession } from "../data/storage";
import "./StudentLoginPage.css";

interface LoginFormErrors {
  email?: string;
  password?: string;
}

function QueueKuBrandMark() {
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

export function StudentLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginFormErrors>({});

  function validate(): LoginFormErrors {
    const nextErrors: LoginFormErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = "Email UI wajib diisi.";
    } else if (!trimmedEmail.includes("@")) {
      nextErrors.email = "Masukkan format email yang valid (contoh: nama@ui.ac.id).";
    }

    if (!password.trim()) {
      nextErrors.password = "Password wajib diisi.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const trimmedEmail = email.trim();
    const displayName = trimmedEmail.split("@")[0] || "Mahasiswa";

    setMockSession({
      role: "student",
      displayName,
      signedInAt: new Date().toISOString(),
    });

    navigate(APP_ROUTES.queues);
  }

  return (
    <div className="qk-login-page">
      <a className="qk-skip-link" href="#student-login-main">
        Lewati ke form login
      </a>

      <header>
        <Link to={APP_ROUTES.home} className="qk-login-brand">
          <QueueKuBrandMark />
          <span>
            Queue<span className="qk-login-brand__accent">Ku</span>
          </span>
        </Link>
      </header>

      <main id="student-login-main" className="qk-login-main" tabIndex={-1}>
        <section className="qk-login-card" aria-labelledby="student-login-title">
          <h1 id="student-login-title" className="qk-login-card__title">
            Selamat datang di Queue Check
          </h1>
          <p className="qk-login-card__subtitle">
            Masuk untuk mengecek antrean kantin
          </p>

          <form className="qk-login-form" onSubmit={handleSubmit} noValidate>
            <Input
              label="Email UI"
              type="email"
              name="email"
              placeholder="nama@ui.ac.id"
              autoComplete="email"
              value={email}
              error={errors.email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
            />

            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="Masukkan password"
              autoComplete="current-password"
              value={password}
              error={errors.password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
            />

            <div className="qk-login-actions">
              <Button
                type="submit"
                size="md"
                className="qk-login-btn-primary"
              >
                Login Sekarang
              </Button>

              <Link
                to={APP_ROUTES.tenantLogin}
                className={getButtonClassName({
                  variant: "secondary",
                  size: "md",
                  className: "qk-login-btn-tenant",
                })}
              >
                Login sebagai tenant
              </Link>
            </div>
          </form>

          <Link to={APP_ROUTES.home} className="qk-login-back">
            ← Kembali ke Home
          </Link>
        </section>
      </main>
    </div>
  );
}
