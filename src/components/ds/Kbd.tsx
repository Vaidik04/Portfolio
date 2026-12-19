import React from "react";
import { cn } from "@/lib/utils";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export const Kbd: React.FC<KbdProps> = ({ children, className, ...props }) => {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md",
        "bg-[#070C15] border border-[rgba(145,161,181,0.28)] border-b-[2px] border-b-[rgba(145,161,181,0.38)]",
        "font-mono text-[10px] font-semibold text-[#F1F5F9] leading-none tracking-tight select-none",
        className
      )}
      {...props}
    >
      {children}
    </kbd>
  );
};
