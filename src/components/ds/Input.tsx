"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FieldWrapperProps {
  id: string;
  label: string;
  required?: boolean;
  helperText?: string;
  errorText?: string;
  successText?: string;
  className?: string;
  children: React.ReactNode;
}

export const FieldWrapper: React.FC<FieldWrapperProps> = ({
  id,
  label,
  required,
  helperText,
  errorText,
  successText,
  className,
  children,
}) => {
  const hintId = `${id}-hint`;
  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      <label
        htmlFor={id}
        className="text-xs font-mono uppercase tracking-wider text-[#91A1B5] flex items-center gap-1"
      >
        <span>{label}</span>
        {required && (
          <span className="text-[#39D0BD]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {errorText ? (
        <p id={hintId} role="alert" className="text-xs font-sans text-[#EF7777] flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorText}</span>
        </p>
      ) : successText ? (
        <p id={hintId} className="text-xs font-sans text-[#55C99A] flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{successText}</span>
        </p>
      ) : helperText ? (
        <p id={hintId} className="text-xs font-sans text-[#708198]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
};

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  leadingIcon?: React.ReactNode;
  trailingAction?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, leadingIcon, trailingAction, disabled, readOnly, ...props }, ref) => {
    return (
      <div className="relative flex items-center w-full">
        {leadingIcon && (
          <span className="absolute left-3 text-[#708198] pointer-events-none flex items-center">
            {leadingIcon}
          </span>
        )}
        <input
          ref={ref}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={invalid || undefined}
          className={cn(
            "w-full min-h-[44px] rounded-xl bg-[#0A1320] border text-sm font-sans text-[#F1F5F9] placeholder:text-[#708198] transition-colors",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD]/50 focus:border-[#39D0BD]",
            leadingIcon ? "pl-9" : "pl-3.5",
            trailingAction ? "pr-10" : "pr-3.5",
            invalid
              ? "border-[#EF7777]/70 focus:border-[#EF7777] focus-visible:ring-[#EF7777]/40"
              : "border-[rgba(145,161,181,0.18)] hover:border-[rgba(145,161,181,0.34)]",
            disabled && "opacity-50 cursor-not-allowed bg-[#070C15]",
            readOnly && "bg-[#0C1524] text-[#91A1B5]",
            className
          )}
          {...props}
        />
        {trailingAction && (
          <div className="absolute right-2 flex items-center">{trailingAction}</div>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface SearchInputProps extends Omit<InputProps, "leadingIcon" | "trailingAction" | "type"> {
  onClear?: () => void;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ value, onClear, ...props }, ref) => {
    const hasValue = typeof value === "string" && value.length > 0;
    return (
      <Input
        ref={ref}
        type="search"
        value={value}
        leadingIcon={<Search className="w-4 h-4 text-[#708198]" />}
        trailingAction={
          hasValue && onClear ? (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear search"
              className="p-1.5 rounded-lg text-[#708198] hover:text-[#F1F5F9] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : undefined
        }
        {...props}
      />
    );
  }
);
SearchInput.displayName = "SearchInput";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, disabled, readOnly, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={invalid || undefined}
        className={cn(
          "w-full min-h-[112px] rounded-xl bg-[#0A1320] border px-3.5 py-2.5 text-sm font-sans text-[#F1F5F9] placeholder:text-[#708198] transition-colors resize-y",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D0BD]/50 focus:border-[#39D0BD]",
          invalid
            ? "border-[#EF7777]/70 focus:border-[#EF7777] focus-visible:ring-[#EF7777]/40"
            : "border-[rgba(145,161,181,0.18)] hover:border-[rgba(145,161,181,0.34)]",
          disabled && "opacity-50 cursor-not-allowed bg-[#070C15]",
          readOnly && "bg-[#0C1524] text-[#91A1B5]",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
