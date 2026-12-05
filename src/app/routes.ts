export const APP_ROUTES = {
  home: "/",
  explore: "/explore",
  queues: "/queues",
  studentLogin: "/login",
  tenantLogin: "/tenant/login",
  tenantDashboard: "/tenant/dashboard",
} as const;

export interface IssueRouteEntry {
  issues: string;
  route: string;
  modulePath: string;
  scope: string;
}

export const ISSUE_ROUTE_MAP: IssueRouteEntry[] = [
  {
    issues: "#1-#7",
    route: APP_ROUTES.home,
    modulePath: "src/pages/LandingPage.tsx + src/features/landing/LandingSections.tsx",
    scope: "Landing & header sections",
  },
  {
    issues: "#1-#7",
    route: APP_ROUTES.explore,
    modulePath: "src/pages/ExploreFeaturesPage.tsx",
    scope: "Explore QueueKu features",
  },
  {
    issues: "#8",
    route: APP_ROUTES.studentLogin,
    modulePath: "src/pages/StudentLoginPage.tsx",
    scope: "Student login screen",
  },
  {
    issues: "#9",
    route: APP_ROUTES.tenantLogin,
    modulePath: "src/pages/TenantLoginPage.tsx",
    scope: "Tenant login screen",
  },
  {
    issues: "#10",
    route: APP_ROUTES.tenantDashboard,
    modulePath: "src/pages/TenantDashboardPage.tsx",
    scope: "Tenant dashboard (profile, queue count, wait-time estimate)",
  },
  {
    issues: "#11",
    route: APP_ROUTES.queues,
    modulePath: "src/pages/QueueBrowsePage.tsx",
    scope: "Public canteen-queue browser",
  },
  {
    issues: "#12",
    route: APP_ROUTES.queues,
    modulePath: "src/features/queues/TenantOverviewModal.tsx",
    scope: "Tenant overview popup/modal",
  },
];
