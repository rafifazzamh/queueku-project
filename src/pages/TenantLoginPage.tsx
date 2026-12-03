import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../app/routes";
import { Button, Input } from "../components/ui";
import { getMockTenants, setMockSession } from "../data/storage";
import { AuthCardLayout } from "../features/auth/AuthCardLayout";

interface TenantLoginFormErrors {
  email?: string;
  password?: string;
}

export function TenantLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<TenantLoginFormErrors>({});

  function validate(): TenantLoginFormErrors {
    const nextErrors: TenantLoginFormErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = "Email wajib diisi.";
    } else if (!trimmedEmail.includes("@")) {
      nextErrors.email = "Masukkan format email yang valid (contoh: username@gmail.com).";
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
    const displayName = trimmedEmail.split("@")[0] || "Tenant";
    const defaultTenantId = getMockTenants()[0]?.id ?? "tenant-1";

    setMockSession({
      role: "tenant",
      displayName,
      tenantId: defaultTenantId,
      signedInAt: new Date().toISOString(),
    });

    navigate(APP_ROUTES.tenantDashboard);
  }

  return (
    <AuthCardLayout
      title="Halo, Tenant QueueKu!"
      subtitle="Masuk untuk memperbarui antrean tenant Anda"
    >
      <form className="qk-login-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="username@gmail.com"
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
        </div>
      </form>
    </AuthCardLayout>
  );
}
