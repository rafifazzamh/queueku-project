import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./Button";
import "./ui.css";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  className?: string;
  closeButtonLabel?: string;
  closeButtonContent?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  className = "",
  closeButtonLabel = "Tutup dialog",
  closeButtonContent = "Tutup",
  children,
  footer,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="qk-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className={["qk-modal", className].filter(Boolean).join(" ")}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
      >
        <div className="qk-modal__header">
          <div>
            <h2 id={titleId} className="qk-modal__title">
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className="qk-modal__description">
                {description}
              </p>
            ) : null}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="qk-modal__close"
            onClick={onClose}
            aria-label={closeButtonLabel}
          >
            {closeButtonContent}
          </Button>
        </div>

        <div className="qk-modal__body">{children}</div>

        {footer ? <div className="qk-modal__footer">{footer}</div> : null}
      </div>
    </div>
  );
}
