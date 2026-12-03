import type { HTMLAttributes, ReactNode } from "react";
import "./ui.css";

export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: CardPadding;
  interactive?: boolean;
  children: ReactNode;
}

export function Card({
  padding = "md",
  interactive = false,
  className = "",
  children,
  ...props
}: CardProps) {
  const classes = [
    "qk-card",
    `qk-card--pad-${padding}`,
    interactive ? "qk-card--interactive" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
