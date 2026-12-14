import React, { useMemo } from "react";
import { cn } from "../../lib/utils";

interface ProgressiveBlurProps {
  className?: string;
  height?: string;
  width?: string;
  position?: "top" | "bottom" | "left" | "right" | "both" | "both-x";
  blur?: number;
  intensity?: number;
}

export function ProgressiveBlur({
  className,
  height = "12%",
  width = "12%",
  position = "bottom",
  blur = 40,
  intensity = 0.85,
}: ProgressiveBlurProps) {
  const styleVars = useMemo(
    () =>
      ({
        "--blur-h": height,
        "--blur-w": width,
        "--blur-amount": `${blur}px`,
        "--fade": intensity.toString(),
      }) as React.CSSProperties,
    [height, width, blur, intensity]
  );

  const maskGradient = useMemo(() => {
    const fade = Math.min(0.9, intensity);
    switch (position) {
      case "bottom":
        return `linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,${fade}) 70%, rgba(0,0,0,1) 100%)`;
      case "top":
        return `linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,${fade}) 70%, rgba(0,0,0,1) 100%)`;
      case "left":
        return `linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,${fade}) 70%, rgba(0,0,0,1) 100%)`;
      case "right":
        return `linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,${fade}) 70%, rgba(0,0,0,1) 100%)`;
      case "both":
        return `linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,${fade}) 50%, rgba(0,0,0,0))`;
      case "both-x":
        return `linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,${fade}) 50%, rgba(0,0,0,0))`;
      default:
        return "linear-gradient(to bottom, transparent, black)";
    }
  }, [position, intensity]);

  const posClass =
    position === "top"
      ? "top-0 inset-x-0 h-[var(--blur-h)]"
      : position === "bottom"
      ? "bottom-0 inset-x-0 h-[var(--blur-h)]"
      : position === "left"
      ? "left-0 inset-y-0 w-[var(--blur-w)]"
      : position === "right"
      ? "right-0 inset-y-0 w-[var(--blur-w)]"
      : position === "both"
      ? "top-0 inset-x-0 h-[var(--blur-h)]"
      : "left-0 inset-y-0 w-[var(--blur-w)]";

  return (
    <div
      className={cn(
        "pointer-events-none fixed z-20 overflow-hidden select-none content-visibility-auto contain-strict",
        posClass,
        className
      )}
      style={styleVars}
    >
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(var(--blur-amount))",
          WebkitBackdropFilter: "blur(var(--blur-amount))",
          maskImage: maskGradient,
          WebkitMaskImage: maskGradient,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskMode: "alpha",
          transform: "translateZ(0)",
          willChange: "backdrop-filter, mask-image",
        }}
      />
    </div>
  );
}
