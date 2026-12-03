import { IssuePlaceholder } from "../../components/dev/IssuePlaceholder";

interface LandingSectionSlot {
  issue: string;
  id: string;
  title: string;
  summary: string;
}

const LANDING_SECTION_SLOTS: LandingSectionSlot[] = [
  {
    issue: "Issue #1 - #7",
    id: "landing-sections",
    title: "Landing & Header Sections",
    summary:
      "Area terisolasi untuk implementasi header dan section halaman landing (Issue #1 sampai #7). Setiap section dapat dipecah menjadi komponen terpisah di folder src/features/landing/.",
  },
];

export function LandingSections() {
  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      {LANDING_SECTION_SLOTS.map((slot) => (
        <section key={slot.id} aria-label={slot.title}>
          <IssuePlaceholder
            issues={slot.issue}
            title={slot.title}
            modulePath="src/features/landing/LandingSections.tsx"
            summary={slot.summary}
          />
        </section>
      ))}
    </div>
  );
}
