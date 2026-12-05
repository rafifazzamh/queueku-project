import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "../components/feedback/StateViews";
import { AppShell } from "../components/layout/AppShell";
import { ExploreFeaturesPage } from "../pages/ExploreFeaturesPage";
import { LandingPage } from "../pages/LandingPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { QueueBrowsePage } from "../pages/QueueBrowsePage";
import { StudentLoginPage } from "../pages/StudentLoginPage";
import { TenantDashboardPage } from "../pages/TenantDashboardPage";
import { TenantLoginPage } from "../pages/TenantLoginPage";
import { APP_ROUTES } from "./routes";

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path={APP_ROUTES.home} element={<LandingPage />} />
          <Route
            path={APP_ROUTES.explore}
            element={<ExploreFeaturesPage />}
          />
          <Route
            path={APP_ROUTES.studentLogin}
            element={<StudentLoginPage />}
          />
          <Route
            path={APP_ROUTES.tenantLogin}
            element={<TenantLoginPage />}
          />
          <Route
            path={APP_ROUTES.tenantDashboard}
            element={<TenantDashboardPage />}
          />
          <Route path={APP_ROUTES.queues} element={<QueueBrowsePage />} />
          <Route element={<AppShell />}>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
