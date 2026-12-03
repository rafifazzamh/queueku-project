import type { ReactNode } from "react";
import { Badge, Card } from "../ui";
import "./IssuePlaceholder.css";

export interface IssuePlaceholderProps {
  issues: string;
  title: string;
  modulePath: string;
  summary: string;
  children?: ReactNode;
}

/**
 * Neutral scaffold marker for route/section slots mapped to existing GitHub issues.
 * Replace this placeholder when implementing the corresponding issue.
 */
export function IssuePlaceholder({
  issues,
  title,
  modulePath,
  summary,
  children,
}: IssuePlaceholderProps) {
  return (
    <Card padding="lg" className="qk-placeholder">
      <div className="qk-placeholder__meta">
        <Badge tone="primary">{issues}</Badge>
        <code className="qk-placeholder__path">{modulePath}</code>
      </div>
      <h2 className="qk-placeholder__title">{title}</h2>
      <p className="qk-placeholder__summary">{summary}</p>
      {children ? <div className="qk-placeholder__slot">{children}</div> : null}
    </Card>
  );
}
