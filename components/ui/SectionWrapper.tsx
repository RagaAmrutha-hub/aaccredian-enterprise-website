import React from "react";
import { cn } from "@/lib/utils";

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  background?: "white" | "slate" | "primary-light";
  container?: boolean;
}

export function SectionWrapper({
  className,
  background = "white",
  container = true,
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <section
      className={cn(
        "py-20 md:py-28",
        {
          "bg-white": background === "white",
          "bg-slate-50": background === "slate",
          "bg-[#1A73E8]/5": background === "primary-light",
        },
        className
      )}
      {...props}
    >
      {container ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}
