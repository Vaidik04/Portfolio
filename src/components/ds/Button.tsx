"use client";

import React from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "technical"
  | "product";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "touch";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  accentColor?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#F1F5F9] text-[#070C15] hover:bg-[#39D0BD] active:bg-[#2BB5A4] font-semibold shadow-sm",
  secondary:
    "bg-[#132238] text-[#F1F5F9] border border-[#91A1B5]/20 hover:bg-[#1A2A40] hover:border-[#39D0BD]/40",
  outline:
    "bg-transparent text-[#F1F5F9] border border-[#91A1B5]/25 hover:border-[#39D0BD]/60 hover:text-[#39D0BD]",
  ghost:
    "bg-transparent text-[#91A1B5] hover:text-[#F1F5F9] hover:bg-[#132238]/60",
  destructive:
    "bg-rose-500/15 text-rose-300 border border-rose-500/35 hover:bg-rose-500/25",
  technical:
    "bg-[#0C1524] text-[#65CFE5] border border-[#39D0BD]/30 hover:bg-[#132238] hover:border-[#65CFE5]/60 font-mono",
  product:
    "text-[#070C15] font-semibold hover:brightness-110",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "px-2.5 py-1 text-[10px] rounded-md gap-1.5",
  sm: "px-3.5 py-1.5 text-xs rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-xs rounded-full gap-2",
  lg: "px-6 py-3.5 text-xs rounded-full gap-2.5",
  touch: "min-h-[44px] min-w-[44px] px-5 py-2.5 text-xs rounded-full gap-2",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      fullWidth = false,
      leadingIcon,
      trailingIcon,
      accentColor,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const productStyle =
      variant === "product" && accentColor
        ? { backgroundColor: accentColor, ...style }
        : style;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        style={productStyle}
        className={`inline-flex items-center justify-center font-mono uppercase tracking-wider transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39D0BD] disabled:opacity-45 disabled:pointer-events-none active:scale-[0.98] cursor-pointer ${
          VARIANT_CLASSES[variant]
        } ${SIZE_CLASSES[size]} ${fullWidth ? "w-full" : ""} ${className}`}
        {...rest}
      >
        {loading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin flex-shrink-0" aria-hidden="true" />
        ) : (
          leadingIcon && <span className="flex-shrink-0">{leadingIcon}</span>
        )}
        <span>{children}</span>
        {!loading && trailingIcon && <span className="flex-shrink-0">{trailingIcon}</span>}
      </button>
    );
  }
);
Button.displayName = "Button";
