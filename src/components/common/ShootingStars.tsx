import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";
import { useTheme } from "../../context/ThemeContext";

interface Star {
  id: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
}

export function ShootingStars({
  minSpeed = 10,
  maxSpeed = 30,
  minDelay = 1200,
  maxDelay = 4200,
  starColor = "#9E00FF",
  trailColor = "#2EB9DF",
  starWidth = 10,
  starHeight = 1,
  className,
}: {
  minSpeed?: number;
  maxSpeed?: number;
  minDelay?: number;
  maxDelay?: number;
  starColor?: string;
  trailColor?: string;
  starWidth?: number;
  starHeight?: number;
  className?: string;
}) {
  const [star, setStar] = useState<Star | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const spawn = () => {
      const edge = Math.floor(Math.random() * 4);
      const offset = Math.random() * window.innerWidth;
      let start = { x: 0, y: 0, angle: 45 };
      if (edge === 0) start = { x: offset, y: 0, angle: 45 };
      else if (edge === 1) start = { x: window.innerWidth, y: offset, angle: 135 };
      else if (edge === 2) start = { x: offset, y: window.innerHeight, angle: 225 };
      else start = { x: 0, y: offset, angle: 315 };

      setStar({
        id: Date.now(),
        x: start.x,
        y: start.y,
        angle: start.angle,
        scale: 1,
        speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
        distance: 0,
      });

      timer = setTimeout(spawn, Math.random() * (maxDelay - minDelay) + minDelay);
    };
    spawn();
    return () => clearTimeout(timer);
  }, [minSpeed, maxSpeed, minDelay, maxDelay]);

  useEffect(() => {
    if (!star) return;
    const raf = requestAnimationFrame(() => {
      setStar((prev) => {
        if (!prev) return null;
        const nx = prev.x + prev.speed * Math.cos((prev.angle * Math.PI) / 180);
        const ny = prev.y + prev.speed * Math.sin((prev.angle * Math.PI) / 180);
        const nd = prev.distance + prev.speed;
        if (
          nx < -20 ||
          nx > window.innerWidth + 20 ||
          ny < -20 ||
          ny > window.innerHeight + 20
        ) {
          return null;
        }
        return { ...prev, x: nx, y: ny, distance: nd, scale: 1 + nd / 100 };
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [star]);

  return (
    <svg ref={svgRef} className={cn("w-full h-full absolute inset-0 pointer-events-none", className)}>
      {star && (
        <rect
          key={star.id}
          x={star.x}
          y={star.y}
          width={starWidth * star.scale}
          height={starHeight}
          fill="url(#shooting-star-grad)"
          transform={`rotate(${star.angle}, ${star.x + (starWidth * star.scale) / 2}, ${
            star.y + starHeight / 2
          })`}
        />
      )}
      <defs>
        <linearGradient id="shooting-star-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: trailColor, stopOpacity: 0 }} />
          <stop offset="100%" style={{ stopColor: starColor, stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ThemeAwareShootingStars() {
  const { resolvedTheme } = useTheme();
  if (resolvedTheme === "light") return null;
  return <ShootingStars />;
}
