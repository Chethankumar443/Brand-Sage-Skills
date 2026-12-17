import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "outline" | "ghost" | "pill";
type Size = "sm" | "md" | "lg";

const BASE = "coss-btn";
const VARIANTS: Record<Variant, string> = {
  default: "coss-btn--default",
  outline: "coss-btn--outline",
  ghost: "coss-btn--ghost",
  pill: "coss-btn--pill",
};
const SIZES: Record<Size, string> = {
  sm: "coss-btn--sm",
  md: "coss-btn--md",
  lg: "coss-btn--lg",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  active?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "default",
  size = "md",
  active = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        BASE,
        VARIANTS[variant],
        SIZES[size],
        active && "is-active",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function LinkButton({
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={cn(BASE, VARIANTS[variant], SIZES[size], className)}
      {...props}
    >
      {children}
    </a>
  );
}
