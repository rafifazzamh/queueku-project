import { Link } from "react-router-dom";
import { APP_ROUTES } from "../app/routes";
import { EmptyState } from "../components/feedback/StateViews";
import { getButtonClassName } from "../components/ui";

export function NotFoundPage() {
  return (
    <EmptyState
      title="Halaman tidak ditemukan"
      description="Rute yang Anda buka belum tersedia di QueueKu."
      action={
        <Link to={APP_ROUTES.home} className={getButtonClassName({ variant: "primary" })}>
          Kembali ke Beranda
        </Link>
      }
    />
  );
}
