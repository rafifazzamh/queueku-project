import { Component, type ErrorInfo, type ReactNode } from "react";
import { Badge, Button } from "../ui";
import "./StateViews.css";

export interface LoadingStateProps {
  label?: string;
  description?: string;
}

export function LoadingState({
  label = "Memuat data...",
  description,
}: LoadingStateProps) {
  return (
    <div className="qk-state" role="status" aria-live="polite">
      <span className="qk-state__spinner" aria-hidden="true" />
      <h2 className="qk-state__title">{label}</h2>
      {description ? (
        <p className="qk-state__description">{description}</p>
      ) : null}
    </div>
  );
}

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="qk-state">
      <Badge tone="neutral">Kosong</Badge>
      <h2 className="qk-state__title">{title}</h2>
      <p className="qk-state__description">{description}</p>
      {action ? <div className="qk-state__actions">{action}</div> : null}
    </div>
  );
}

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({
  title = "Terjadi kendala saat menampilkan halaman",
  description = "Silakan coba lagi beberapa saat atau muat ulang halaman.",
  onRetry,
  retryLabel = "Coba Lagi",
}: ErrorStateProps) {
  return (
    <div className="qk-state qk-state--error" role="alert">
      <Badge tone="danger">Error</Badge>
      <h2 className="qk-state__title">{title}</h2>
      <p className="qk-state__description">{description}</p>
      {onRetry ? (
        <div className="qk-state__actions">
          <Button variant="secondary" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("QueueKu ErrorBoundary caught an error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="qk-container" style={{ paddingBlock: "2.5rem" }}>
          <ErrorState
            onRetry={() => {
              this.setState({ hasError: false });
            }}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
