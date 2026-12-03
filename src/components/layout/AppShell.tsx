import { useId, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { APP_ROUTES } from "../../app/routes";
import { Button } from "../ui";
import "./AppShell.css";

const NAV_ITEMS = [
  { to: APP_ROUTES.home, label: "Beranda", end: true },
  { to: APP_ROUTES.queues, label: "Antrean Kantin", end: false },
  { to: APP_ROUTES.studentLogin, label: "Masuk Mahasiswa", end: false },
  { to: APP_ROUTES.tenantLogin, label: "Masuk Tenant", end: false },
  { to: APP_ROUTES.tenantDashboard, label: "Dashboard Tenant", end: false },
];

export function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navId = useId();

  return (
    <div className="qk-shell">
      <a className="qk-skip-link" href="#main-content">
        Lewati ke konten utama
      </a>

      <header className="qk-header">
        <div className="qk-container qk-header__inner">
          <NavLink
            to={APP_ROUTES.home}
            className="qk-brand"
            onClick={() => setMenuOpen(false)}
          >
            <span className="qk-brand__mark" aria-hidden="true">
              Q
            </span>
            <span>QueueKu</span>
          </NavLink>

          <Button
            variant="secondary"
            size="sm"
            className="qk-nav-toggle"
            aria-expanded={menuOpen}
            aria-controls={navId}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Tutup Menu" : "Menu"}
          </Button>

          <nav
            id={navId}
            aria-label="Navigasi utama"
            className={`qk-nav ${menuOpen ? "qk-nav--open" : ""}`}
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="qk-nav__link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" className="qk-main" tabIndex={-1}>
        <div className="qk-container">
          <Outlet />
        </div>
      </main>

      <footer className="qk-footer">
        <div className="qk-container qk-footer__inner">
          <span>QueueKu · Fondasi MVP Lokal Browser</span>
          <span>Data mock disimpan di localStorage (tanpa backend)</span>
        </div>
      </footer>
    </div>
  );
}
