import React from "react";

/**
 * Utility to join class names.
 * You'll see this a lot in React projects.
 */
function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  /**
   * When true, the card looks clickable (subtle hover)
   * Use it for interactive cards or list rows.
   */
  hoverable?: boolean;
};

export default function Card({
  hoverable = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        // Base look (portfolio-grade)
        "rounded-2xl bg-white p-5 shadow-sm",
        // Subtle border for crisp edges
        "ring-1 ring-gray-200/70",
        // Optional interactivity
        hoverable && "transition hover:shadow-md hover:ring-gray-300/70",
        // Allow caller to extend
        className
      )}
      {...props}
    />
  );
}
