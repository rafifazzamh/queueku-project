import { useId, useState } from "react";

interface FaqItem {
  question: string;
  answer?: string[];
}

/**
 * Only items with an `answer` can be expanded.
 * Per the current design, only the first question has a dropdown.
 */
const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu QueueKu?",
    answer: [
      "Website untuk memantau kondisi antrean dan estimasi waktu tunggu di tenant kantin Fasilkom UI.",
      "Dengan begitu, kamu bisa membandingkan tenant sebelum berangkat.",
    ],
  },
  { question: "Seberapa akurat estimasi waktu tunggunya?" },
  { question: "Apakah saya bisa memesan makanan lewat QueueKu?" },
  { question: "Siapa yang bisa menggunakan QueueKu?" },
];

function ToggleIcon({ open }: { open: boolean }) {
  return (
    <span className="qk-faq-item__toggle" aria-hidden="true">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M1.5 5H8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        {!open && (
          <path d="M5 1.5V8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        )}
      </svg>
    </span>
  );
}

export function LandingFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section id="faq" className="qk-landing-faq" aria-label="Pertanyaan yang sering diajukan">
      <div className="qk-landing-container">
        <div className="qk-faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const hasAnswer = Boolean(item.answer?.length);
            const isOpen = hasAnswer && openIndex === index;
            const panelId = `${baseId}-panel-${index}`;

            return (
              <div
                key={item.question}
                className={`qk-faq-item ${isOpen ? "qk-faq-item--open" : ""}`}
              >
                {hasAnswer ? (
                  <button
                    type="button"
                    className="qk-faq-item__header"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="qk-faq-item__question">{item.question}</span>
                    <ToggleIcon open={isOpen} />
                  </button>
                ) : (
                  <div className="qk-faq-item__header qk-faq-item__header--static">
                    <span className="qk-faq-item__question">{item.question}</span>
                    <ToggleIcon open={false} />
                  </div>
                )}

                {isOpen && (
                  <div id={panelId} className="qk-faq-item__answer">
                    {item.answer!.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
