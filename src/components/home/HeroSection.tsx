import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { EMAIL } from "../../data/siteData";
import { AuroraText } from "../common/AuroraText";
import { GlassCopyBtn } from "../common/GlassCopyBtn";
import { GlassyButton } from "../common/GlassyButton";
import { ThemeAwareShootingStars } from "../common/ShootingStars";
import { TypingText } from "../common/TypingText";

function SpotlightBeam({
  side,
  translateY = -350,
  width = 1000,
  height = 1580,
  smallWidth = 250,
  xOffset = 200,
  duration = 2,
  gradients,
}: {
  side: "left" | "right";
  translateY?: number;
  width?: number;
  height?: number;
  smallWidth?: number;
  xOffset?: number;
  duration?: number;
  gradients: { first: string; second: string; third: string };
}) {
  const isLeft = side === "left";
  const angle = isLeft ? -45 : 45;
  const sidePos = isLeft ? "left-0" : "right-0";
  const originClass = isLeft ? "origin-top-left" : "origin-top-right";

  const rays = [
    { transform: `translateY(${translateY}px) rotate(${angle}deg)`, type: "first" as const, origin: "" },
    {
      transform: `rotate(${angle}deg) translate(${isLeft ? "5%" : "-5%"}, -50%)`,
      type: "second" as const,
      origin: originClass,
    },
    {
      transform: `rotate(${angle}deg) translate(${isLeft ? "-180%" : "180%"}, -70%)`,
      type: "third" as const,
      origin: originClass,
    },
  ];

  return (
    <motion.div
      animate={{ x: [0, isLeft ? xOffset / 2 : -xOffset / 2, 0], opacity: [0.9, 1, 0.9] }}
      transition={{ duration: duration * 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      className={`absolute top-0 ${sidePos} w-full h-full z-40 pointer-events-none transform-gpu will-change-transform`}
    >
      {rays.map((ray, i) => (
        <div
          key={i}
          style={{
            transform: ray.transform,
            background: gradients[ray.type],
            width: ray.type === "first" ? `${width}px` : `${smallWidth}px`,
            height: `${height}px`,
            borderRadius: "50%",
          }}
          className={`absolute top-0 ${sidePos} ${ray.origin} transform-gpu will-change-transform`}
        />
      ))}
    </motion.div>
  );
}

function Spotlight() {
  const { resolvedTheme } = useTheme();

  const gradients = useMemo(
    () =>
      resolvedTheme === "light"
        ? {
          first:
            "radial-gradient(70% 70% at 50% 30%, hsla(220, 90%, 60%, 0.08) 0%, hsla(260, 80%, 50%, 0.03) 40%, transparent 80%)",
          second:
            "radial-gradient(50% 50% at 50% 50%, hsla(280, 90%, 60%, 0.06) 0%, hsla(200, 90%, 45%, 0.02) 60%, transparent 100%)",
          third:
            "radial-gradient(50% 50% at 50% 50%, hsla(320, 100%, 60%, 0.05) 0%, hsla(240, 90%, 40%, 0.02) 50%, transparent 100%)",
        }
        : {
          first:
            "radial-gradient(70% 70% at 50% 30%, hsla(35, 100%, 50%, 0.12) 0%, hsla(45, 100%, 40%, 0.06) 40%, transparent 80%)",
          second:
            "radial-gradient(50% 50% at 50% 50%, hsla(40, 100%, 45%, 0.1) 0%, hsla(30, 100%, 35%, 0.04) 60%, transparent 100%)",
          third:
            "radial-gradient(50% 50% at 50% 50%, hsla(25, 100%, 50%, 0.08) 0%, hsla(20, 100%, 40%, 0.03) 50%, transparent 100%)",
        },
    [resolvedTheme]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      className="pointer-events-none absolute -z-10 inset-0 h-full w-full"
    >
      <SpotlightBeam side="left" gradients={gradients} />
      <SpotlightBeam side="right" gradients={gradients} />
    </motion.div>
  );
}

function HorizonGlow() {
  return (
    <div className="relative h-60 w-full -z-[20] mt-4 animate-fade-in-up">
      <div
        className="absolute bottom-0 left-1/2 z-0 h-[400px] w-[1200px] -translate-x-1/2 transform overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 30%, black 70%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 30%, black 70%, transparent)",
        }}
      >
        <div className="absolute bottom-[150px] left-1/2 h-[120px] w-[900px] -translate-x-1/2 transform bg-[radial-gradient(50%_50%_at_50%_50%,#6a0dad_0%,rgba(255,105,180,0)_100%)] blur-[60px] dark:bg-[radial-gradient(50%_50%_at_50%_50%,#ff69b4_0%,rgba(10,10,10,0)_100%)] animate-glow-pulse transform-gpu will-change-transform" />
        <div className="absolute bottom-[180px] left-1/2 h-[100px] w-[600px] -translate-x-1/2 transform bg-[radial-gradient(50%_50%_at_50%_50%,#4169E1_0%,rgba(0,191,255,0)_100%)] blur-[70px] dark:bg-[radial-gradient(50%_50%_at_50%_50%,#00BFFF_0%,rgba(10,10,10,0)_100%)] animate-glow-drift transform-gpu will-change-transform" />
        <div
          className="absolute right-[-510px] bottom-[-759px] left-[-532px] aspect-[2.346820809248555/1] h-[956px] rounded-[100%] bg-[#0A0A0A] dark:bg-white"
          style={{
            boxShadow: "inset 0 2px 50px #6a0dad, 0 -15px 50px 1px rgba(255,105,180,0.4)",
          }}
        />
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative z-40 flex flex-col items-center justify-center w-full min-h-screen overflow-hidden bg-[#0A0A0A] dark:bg-white transition-colors duration-500">
      <ThemeAwareShootingStars />
      <Spotlight />

      <div className="w-full">
        <div className="flex flex-col items-center justify-center px-4 text-center pt-26 md:pt-32 lg:pt-38 relative min-h-[100dvh]">
          {/*          
          <div className="mb-6 rounded-full bg-white/10 dark:bg-black/5 border border-black/20 dark:border-black/15 backdrop-blur-[10px] px-3 py-1 text-xs text-white dark:text-black flex items-center justify-center gap-2 animate-fade-in-up opacity-0 [animation-delay:100ms]">
            <div className="flex items-center justify-center bg-green-500 text-black dark:text-white px-1.5 py-0.5 text-[10px] rounded-lg [text-shadow:0_0_1px_#fff,0_0_0.5px_#fff]">
              NEW
            </div>
            <button
              type="button"
              onClick={() => navigate("/work")}
              className="relative font-alata cursor-pointer px-0 py-0 font-medium transition-colors text-[12px] md:text-[14px] text-white [text-shadow:0_0_1px_#fff,0_0_0.5px_#fff] dark:text-black dark:[text-shadow:none]"
            >
              <span className="relative inline-flex items-center text-transparent bg-clip-text bg-[linear-gradient(110deg,#a3a3a3,45%,#ffffff,55%,#a3a3a3)] dark:bg-[linear-gradient(110deg,#525252,45%,#000000,55%,#525252)] bg-[length:200%_100%] animate-shiny-sweep">
                Introducing PortFolio...!
              </span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white dark:text-black" />
          </div> */}

          {/* Main Headline */}
          <h1 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-Eb_Garamond text-white dark:text-black my-2 w-full py-px text-center text-4xl leading-snug text-balance md:text-5xl lg:text-6xl">
            <span className="md:text-nowrap">I create digital journeys that </span>
            <br className="hidden md:block" />
            spark innovation{" "}
            <AuroraText className="bg-gradient-to-b from-zinc-500 via-zinc-600 to-zinc-900 bg-clip-text tracking-tight text-transparent italic dark:from-zinc-700 dark:via-zinc-200 dark:to-zinc-50">
              Digital Realities
            </AuroraText>
          </h1>

          {/* Typed Subtitle */}
          <p
            className="mt-4 font-CodeFont text-neutral-300 dark:text-neutral-700 mx-auto animate-fade-in-up opacity-0 [animation-delay:300ms]"
            style={{
              fontSize: "clamp(0.875rem, 2.5vw, 1.25rem)",
              lineHeight: 1.6,
              maxWidth: "36rem",
              whiteSpace: "pre-wrap",
              overflow: "hidden",
            }}
          >
            <TypingText text="Hi! I'm Nagender | A Full Stack Developer" />
          </p>

          {/* CTA & Copy Email */}
          <div className="flex flex-col sm:flex-row items-center 2xl:gap-10 justify-center mt-5 gap-4 animate-fade-in-up opacity-0 [animation-delay:400ms]">
            <Link to="/about">
              <GlassyButton className="font-alata w-full sm:w-auto">Let&apos;s Connect</GlassyButton>
            </Link>
            <GlassCopyBtn
              command={EMAIL}
              className="text-slate-200 dark:text-black w-full sm:w-auto font-CodeFont text-[14px]"
            />
          </div>

          <HorizonGlow />
        </div>
      </div>
    </section>
  );
}
