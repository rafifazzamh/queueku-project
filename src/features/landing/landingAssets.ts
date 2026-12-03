/**
 * Central asset registry for the QueueKu Landing Page.
 *
 * Asset files in `public/assets/`:
 * - `public/assets/logo.svg`  (top-left navigation logo + QueueKu wordmark)
 * - `public/assets/timer.svg` (timer icon inside the "Rencanakan Tepat Waktu" card)
 * - `public/assets/ayam2.svg` (food thumbnail for Ayam Tulang Lunak)
 * - `public/assets/ayam1.svg` (food thumbnail for Ayam KPK)
 */
export const LANDING_ASSETS = {
  navLogo: {
    src: "/assets/logo.svg",
    alt: "QueueKu",
    /**
     * `logo.svg` already includes both the QueueKu icon and wordmark.
     */
    showWordmark: false,
  },
  timerIcon: {
    src: "/assets/timer.svg",
    alt: "Timer",
  },
  foodAyamTulangLunak: {
    src: "/assets/ayam2.svg",
    alt: "Ayam Tulang Lunak",
  },
  foodAyamKpk: {
    src: "/assets/ayam1.svg",
    alt: "Ayam KPK",
  },
} as const;
