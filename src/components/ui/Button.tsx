import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "dark-outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-light-primary text-light-on-primary hover:bg-stone-charcoal",
  secondary:
    "bg-transparent text-obsidian-charcoal border border-obsidian-charcoal hover:bg-obsidian-charcoal hover:text-warm-ivory",
  "dark-outline":
    "bg-transparent text-dark-on-surface border border-dark-on-surface hover:bg-solar-amber hover:border-solar-amber hover:text-obsidian-charcoal",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`group inline-flex items-center gap-gutter-md px-gutter-lg py-gutter-md rounded-xs font-sans text-xs font-semibold uppercase tracking-wider transition-colors ${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
