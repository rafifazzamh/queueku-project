# QueueKu

Fondasi frontend untuk aplikasi pemantauan antrean kantin kampus **QueueKu** menggunakan **React + Vite + TypeScript**.

## Cara Menjalankan Lokal

Pastikan **Node.js** dan **npm** sudah terpasang (proyek ini menggunakan ekosistem Node/npm dengan `node_modules/`, bukan Python `.venv`).

```bash
npm install
npm run dev
```

Script lain yang tersedia:

| Script | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan Vite |
| `npm run typecheck` | Memeriksa tipe TypeScript (`tsc -b`) |
| `npm run build` | Typecheck + production build ke `dist/` |
| `npm run preview` | Menjalankan pratinjau hasil build produksi |

## Struktur Modul

- `src/app/` — Root aplikasi (`App.tsx`) dan daftar rute + pemetaan issue (`routes.ts`).
- `src/styles/` — Design tokens CSS (`tokens.css`) dan gaya dasar aksesibel (`global.css`).
- `src/components/layout/` — Shell responsif lintas halaman (`AppShell.tsx`).
- `src/components/ui/` — Primitif UI reusable (`Button`, `Card`, `Badge`, `Input`, `Modal`).
- `src/components/feedback/` — Komponen status bersama (`LoadingState`, `EmptyState`, `ErrorState`, `ErrorBoundary`).
- `src/components/dev/` — Penanda placeholder sementara (`IssuePlaceholder.tsx`).
- `src/data/` — Tipe domain (`types.ts`), fixture mock (`mockTenants.ts`), dan boundary `localStorage` (`storage.ts`).
- `src/pages/` & `src/features/` — Modul terisolasi per layar/fitur agar kontributor bisa mengerjakan masing-masing issue tanpa mengubah shell atau layar lain.

## Pemetaan Issue GitHub ke Modul

| Issue | Rute | Modul Target | Cakupan |
| --- | --- | --- | --- |
| `#1`–`#7` | `/` | `src/pages/LandingPage.tsx` & `src/features/landing/LandingSections.tsx` | Section landing page & header |
| `#8` | `/login` | `src/pages/StudentLoginPage.tsx` | Login mahasiswa (mock lokal) |
| `#9` | `/tenant/login` | `src/pages/TenantLoginPage.tsx` | Login tenant (mock lokal) |
| `#10` | `/tenant/dashboard` | `src/pages/TenantDashboardPage.tsx` | Dashboard tenant (profil, jumlah antrean, estimasi tunggu) |
| `#11` | `/queues` | `src/pages/QueueBrowsePage.tsx` | Penjelajahan daftar antrean kantin publik |
| `#12` | `/queues` | `src/features/queues/TenantOverviewModal.tsx` | Popup/modal detail tenant |

## Batasan Mock Data MVP

- Seluruh data tenant dan sesi login bersifat **dummy/mock di browser** melalui `src/data/storage.ts` (`localStorage` key `queueku:mvp:v1`).
- Tidak ada backend, autentikasi nyata, atau database user/tenant pada tahap fondasi ini.
