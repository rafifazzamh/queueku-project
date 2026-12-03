import { LandingSections } from "../features/landing/LandingSections";

export function LandingPage() {
  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <h1 className="qk-sr-only">QueueKu Beranda</h1>
      <LandingSections />
    </div>
  );
}
