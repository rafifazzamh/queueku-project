import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../app/routes";
import { Button, Input, getButtonClassName } from "../components/ui";
import { setMockSession } from "../data/storage";
import { AuthCardLayout } from "../features/auth/AuthCardLayout";

interface LoginFormErrors {
  email?: string;
  password?: string;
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
    <AuthCardLayout
      title="Selamat datang di Queue Check"
      subtitle="Masuk untuk mengecek antrean kantin"
    >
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
    </AuthCardLayout>
  );
}
