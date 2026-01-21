import React from "react";

/**
 * Utility to combine class names conditionally.
 * Same helper pattern as Card.tsx.
 */
function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /**
   * Visual importance of the button
   */
  variant?: ButtonVariant;
};

export default function Button({
  variant = "primary",
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition";

  const focusStyles =
    "focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2";

  const disabledStyles = "disabled:opacity-50 disabled:pointer-events-none";

  const variantStyles =
    variant === "primary"
      ? "bg-gray-900 text-white hover:bg-gray-800"
      : variant === "secondary"
      ? "bg-gray-100 text-gray-900 hover:bg-gray-200"
      : "bg-transparent text-gray-900 hover:bg-gray-100";

  return (
    <button
      className={cn(
        baseStyles,
        focusStyles,
        disabledStyles,
        variantStyles,
        className
      )}
      disabled={disabled}
      {...props}
    />
  );
}
