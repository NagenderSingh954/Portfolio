import { useState } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { FOOTER_LINKS, SOCIALS } from "../../data/siteData";
import { AuroraText } from "../common/AuroraText";
import { GlassyButton } from "../common/GlassyButton";
import { TypingText } from "../common/TypingText";
import { DownloadResumeBtn } from "../common/DownloadResumeBtn";
import { SocialIcon } from "../common/SocialIcon";
import { cn } from "../../lib/utils";

function ThemePillSwitch() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  return (
    <div
      className="relative flex items-center justify-between w-[60px] h-[30px] px-2 bg-white/10 dark:bg-black/10 rounded-full cursor-pointer"
      onClick={toggleTheme}
      role="button"
      tabIndex={0}
      aria-label="Toggle color theme"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") toggleTheme();
      }}
    >
      <Sun className="w-4 h-4 text-blue-400" />
      <Moon className="w-4 h-4 text-blue-400" />
      <div
        className={`absolute left-1 w-6 h-6 rounded-full bg-white dark:bg-black shadow-md flex items-center justify-center transition-transform duration-300 ease-in-out transform-gpu will-change-transform ${
          isLight ? "translate-x-[28px]" : "translate-x-0"
        }`}
      >
        <div
          className={`absolute transition-all duration-300 ${
            isLight ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
          }`}
        >
          <Moon className="w-4 h-4 text-black dark:text-white" />
        </div>
        <div
          className={`absolute transition-all duration-300 ${
            !isLight ? "rotate-0 opacity-100" : "rotate-90 opacity-0"
          }`}
        >
          <Sun className="w-4 h-4 text-black" />
        </div>
      </div>
    </div>
  );
}

interface SparkleSpec {
  id: string;
  x: string;
  y: string;
  color: string;
  delay: number;
  scale: number;
  duration: number;
}

const CURRENT_YEAR = new Date().getFullYear();

function SparklesText({
  children,
  className = "",
  firstColor = "#9E7AFF",
  secondColor = "#FE8BBB",
  sparklesCount = 10,
}: {
  children: React.ReactNode;
  className?: string;
  firstColor?: string;
  secondColor?: string;
  sparklesCount?: number;
}) {
  const [sparkles] = useState<SparkleSpec[]>(() =>
    Array.from({ length: sparklesCount }, (_, i) => ({
      id: `${i}`,
      x: `${((i * 37 + 13) % 95) + 2}%`,
      y: `${((i * 53 + 19) % 90) + 5}%`,
      color: i % 2 === 0 ? firstColor : secondColor,
      delay: (i % 5) * 0.4,
      scale: 0.45 + (i % 4) * 0.2,
      duration: 0.9 + (i % 3) * 0.4,
    }))
  );

  return (
    <div
      className={cn("text-6xl font-bold", className)}
      style={
        {
          "--sparkles-first-color": firstColor,
          "--sparkles-second-color": secondColor,
        } as React.CSSProperties
      }
    >
      <span className="relative inline-block">
        {sparkles.map((sp) => (
          <svg
            key={sp.id}
            className="pointer-events-none absolute z-20 animate-sparkle opacity-0"
            style={
              {
                left: sp.x,
                top: sp.y,
                "--scale": sp.scale,
                "--delay": `${sp.delay}s`,
                "--duration": `${sp.duration}s`,
              } as React.CSSProperties
            }
            width="21"
            height="21"
            viewBox="0 0 21 21"
          >
            <path
              d="M9.82531 0.843845C10.0553 0.215178 10.9446 0.215178 11.1746 0.843845L11.8618 2.72026C12.4006 4.19229 12.3916 6.39157 13.5 7.5C14.6084 8.60843 16.8077 8.59935 18.2797 9.13822L20.1561 9.82534C20.7858 10.0553 20.7858 10.9447 20.1561 11.1747L18.2797 11.8618C16.8077 12.4007 14.6084 12.3916 13.5 13.5C12.3916 14.6084 12.4006 16.8077 11.8618 18.2798L11.1746 20.1562C10.9446 20.7858 10.0553 20.7858 9.82531 20.1562L9.13819 18.2798C8.59932 16.8077 8.60843 14.6084 7.5 13.5C6.39157 12.3916 4.19225 12.4007 2.72023 11.8618L0.843814 11.1747C0.215148 10.9447 0.215148 10.0553 0.843814 9.82534L2.72023 9.13822C4.19225 8.59935 6.39157 8.60843 7.5 7.5C8.60843 6.39157 8.59932 4.19229 9.13819 2.72026L9.82531 0.843845Z"
              fill={sp.color}
            />
          </svg>
        ))}
        <strong>{children}</strong>
      </span>
    </div>
  );
}

export function Footer() {
  return (
    <div className="relative w-full bg-[#0A0A0A] dark:bg-white pb-10 overflow-x-hidden z-0">
      {/* CTA Card */}
      <div className="relative w-full max-w-360 mx-auto px-2 sm:px-6 md:px-8 pt-4 md:pt-8">
        <div className="relative w-full h-[65vh] min-h-[450px] md:h-[60vh] bg-[#0A0A0A] dark:bg-zinc-50 overflow-hidden rounded-[0.9rem] border border-white/5 dark:border-black/5">
          <div className="absolute inset-0 z-0 bg-[#000000] dark:bg-[#f8f9fa] overflow-hidden">
            <div className="absolute top-[5%] left-[5%] w-[50%] h-[50%] bg-cyan-500/60 dark:bg-cyan-400/50 rounded-full blur-[70px] md:blur-[90px] pointer-events-none animate-glow-pulse transform-gpu will-change-transform" />
            <div className="absolute bottom-[5%] right-[5%] w-[50%] h-[50%] bg-cyan-500/60 dark:bg-cyan-400/50 rounded-full blur-[70px] md:blur-[90px] pointer-events-none animate-glow-drift transform-gpu will-change-transform" />
            <div className="absolute inset-0 z-10 pointer-events-none backdrop-blur-2xl md:backdrop-blur-[60px] border-t border-white/10 dark:border-black/5 bg-black/10 dark:bg-white/10" />
            <div
              className="absolute inset-0 z-20 pointer-events-none opacity-[0.45] dark:opacity-[0.35] mix-blend-overlay"
              style={{
                backgroundImage: 'url("/images/noise.webp")',
                backgroundSize: "256px 256px",
              }}
            />
            <div className="absolute inset-0 z-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.8)_110%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(255,255,255,0.6)_110%)]" />
          </div>

          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 sm:px-6">
            <h2 className="font-bold mb-4 leading-tight flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 animate-fade-in-up">
              <span className="font-light text-white/90 dark:text-black/80 tracking-wide text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                FROM CONCEPT TO
              </span>
              <SparklesText className="text-white dark:text-black drop-shadow-sm text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                CODE {"</>"}
              </SparklesText>
            </h2>

            <h2 className="font-semibold mb-8 leading-tight flex flex-wrap items-center justify-center gap-x-1 sm:gap-x-2 animate-fade-in-up opacity-0 [animation-delay:100ms]">
              <span className="font-light text-white/90 dark:text-black/80 tracking-wide text-xl sm:text-2xl md:text-3xl lg:text-3xl">
                LET&apos;S TURN IDEAS INTO
              </span>
              <AuroraText className="text-white dark:text-black font-ShadowLight drop-shadow-lg text-3xl sm:text-4xl md:text-5xl lg:text-5xl">
                SOLUTION&apos;S
              </AuroraText>
            </h2>

            <div className="animate-fade-in-up opacity-0 [animation-delay:200ms]">
              <Link to="/contact" aria-label="Contact Me">
                <GlassyButton className="font-alata">Get In Touch</GlassyButton>
              </Link>
            </div>

            <div className="mt-8 flex flex-col text-white justify-center items-center dark:text-black font-alata animate-fade-in-up opacity-0 [animation-delay:300ms]">
              <p className="text-lg font-semibold md:text-2xl">
                I&apos;m available for full-time roles &amp; freelance projects.
              </p>
              <TypingText
                text="I thrive on crafting dynamic web applications and delivering seamless user experiences."
                className="my-2 max-w-xl text-base font-extralight tracking-wide text-balance opacity-75 md:text-xl font-CodeFont"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links & Bottom Row */}
      <footer className="w-full max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 mt-12 mb-8 text-white/60 dark:text-black/60 z-30 animate-fade-in-up opacity-0 [animation-delay:400ms]">
        <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-8 pb-12 border-b border-white/10 dark:border-black/10">
          <div className="space-y-4 max-w-sm">
            <Link to="/" aria-label="Homepage">
              <div className="relative w-14 h-14">
                <img
                  src="/images/logo.png"
                  alt="Nagender Singh Logo Light"
                  className="block dark:hidden w-full h-full object-contain"
                />
                <img
                  src="/images/Darklogo.png"
                  alt="Nagender Singh Logo Dark"
                  className="hidden dark:block w-full h-full object-contain"
                />
              </div>
            </Link>
            <p className="text-xl font-alata leading-relaxed">
              I&apos;m Nagender – a full-stack developer. Thank you for visiting my personal portfolio website. Connect with me over socials.

            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 sm:gap-x-12 lg:gap-x-24 gap-y-10 md:pr-12">
            {Object.entries(FOOTER_LINKS).map(([category, items]) => (
              <div key={category} className="flex flex-col">
                <h3 className="font-alata mb-6 text-white/50 dark:text-black/50 uppercase tracking-[0.2em] text-[0.65rem] font-bold">
                  {category}
                </h3>
                <ul className="space-y-4 text-sm font-semibold">
                  {items.map((item) => (
                    <li key={item.label}>
                      {item.url !== "#" ? (
                        <Link
                          to={item.url}
                          className="hover:text-white/70 font-CodeFont underline dark:hover:text-black/70 cursor-pointer hover:underline transition-colors"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className="opacity-50 cursor-not-allowed text-white dark:text-black">
                          {item.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center text-xs font-medium gap-4">
          <div className="flex flex-col md:flex-row items-center font-CodeFont justify-center gap-3 md:gap-4 text-white/50 dark:text-black/50">
            <p className="tracking-wide text-white/70 dark:text-black/70">
              © {CURRENT_YEAR} Build With Love By Nagender Singh.
            </p>
            <span className="hidden md:block w-1 h-1 rounded-full bg-white/20 dark:bg-black/20" />
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                <Link
                  to="/privacy-policy"
                  className="cursor-pointer transition-all hover:text-white dark:hover:text-black hover:underline underline-offset-4 decoration-white/20 dark:decoration-black/20"
                >
                  Privacy Policy
                </Link>
                <span className="w-1 h-1 rounded-full bg-white/20 dark:bg-black/20" />
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to="/terms-of-use"
                  className="cursor-pointer transition-all hover:text-white dark:hover:text-black hover:underline underline-offset-4 decoration-white/20 dark:decoration-black/20"
                >
                  Terms of Use
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4 flex-wrap justify-center">
            <DownloadResumeBtn />
            <ThemePillSwitch />
            <div className="flex justify-center gap-3">
              {SOCIALS.map((s) => (
                <SocialIcon key={s.name} iconName={s.icon} url={s.url} name={s.name} />
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
