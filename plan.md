
# QueueKu project backbone plan

## Problem and approach

The repository currently contains only a README and license, so there is no existing application stack or implementation to extend. The supplied Figma screenshots show a QueueKu landing page, student and tenant login, a public canteen-queue browser with tenant details, and a tenant dashboard for managing profile, queue counts, and wait-time estimates.

GitHub already has 12 open issues covering the detailed screens and behaviors. Build the editable technical foundation those issues need, and complete shared, unassigned pieces that make the app usable and consistent. Keep each issue's page-specific behavior in its own later implementation; do not duplicate or close existing issues.

## Todos

1. Bootstrap React, Vite, TypeScript, and lightweight routing with local development and production build scripts.
2. Organize editable app, shared-component, page/feature, data, and style modules; add route placeholders mapped to existing issues.
3. Implement unassigned shared foundations: QueueKu design tokens, responsive shell, accessible reusable primitives, and common empty/loading/error presentation.
4. Define typed mock tenant/queue fixtures and a lightweight localStorage boundary for the dummy MVP; do not add real authentication or a user/tenant database.
5. Document setup and the issue-to-module mapping; verify the app starts and builds.

## Notes and boundaries

- Use React + Vite + TypeScript and a small routing library; avoid adding a global state-management framework.
- Existing issues map as follows: #1–#7 landing/header sections; #8 user login; #9 tenant login; #10 tenant dashboard; #11 queue browsing; #12 tenant overview popup.
- Keep each issue's implementation isolated in its relevant feature/page modules so multiple contributors can edit pages without changing the app shell or unrelated screens.
- Build only issue-independent pieces now: project scaffold, modular route skeleton, shared tokens/shell/components, cross-page responsive/accessibility baseline, reusable feedback states, mock-data boundary, and setup documentation.
- Use browser-local mock data only. Do not add a backend, real authentication, user database, or tenant database.
- Do not implement page copy/layout details or screen-specific actions already represented by the open issues.