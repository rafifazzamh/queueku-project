import { LandingFooter } from "../features/landing/LandingFooter";
import { LandingHeader } from "../features/landing/LandingHeader";
import { LandingSections } from "../features/landing/LandingSections";
import "../features/landing/LandingPage.css";

export function LandingPage() {
  return (
    <div className="qk-landing-page">
      <a className="qk-skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <LandingHeader />
      <main id="main-content" className="qk-landing-main" tabIndex={-1}>
        <LandingSections />
      </main>
      <LandingFooter />
    </div>
  );
}
