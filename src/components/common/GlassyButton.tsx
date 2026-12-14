import React from "react";
import { ArrowRight } from "lucide-react";

interface GlassyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const GlassyButton = React.forwardRef<HTMLButtonElement, GlassyButtonProps>(
  ({ children, className = "", ...props }, ref) => (
    <button
      ref={ref}
      className={`group relative inline-flex cursor-pointer items-center justify-between overflow-hidden rounded-full border border-white/10 bg-white/10 py-[2px] pr-[3px] pl-2 text-base font-medium opacity-85 backdrop-blur-xs transition-all hover:bg-transparent md:py-1 md:pr-1 md:pl-3 dark:border-black/10 dark:bg-black/20 my-5 group-hover:scale-125 ${className}`}
      {...props}
    >
      <span className="z-10 px-3 text-[16px] transition-colors duration-300 group-hover:text-black text-white dark:text-black dark:group-hover:text-white">
        {children}
      </span>
      <span className="absolute inset-0 translate-x-[45%] scale-0 rounded-full bg-white opacity-0 transition-all duration-300 ease-in-out group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 dark:bg-black" />
      <span className="z-10 flex items-center justify-center overflow-hidden rounded-full bg-white p-2 transition-colors duration-300 group-hover:bg-transparent md:p-2.5 dark:bg-black">
        <ArrowRight
          size={18}
          className="text-black transition-all duration-300 group-hover:translate-x-5 group-hover:opacity-0 dark:text-white"
        />
        <ArrowRight
          size={18}
          className="absolute -translate-x-5 text-black opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 dark:text-white"
        />
      </span>
    </button>
  )
);
GlassyButton.displayName = "GlassyButton";
