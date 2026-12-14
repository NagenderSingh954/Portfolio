import React from "react";
import { Link } from "react-router-dom";
import { BrainCircuit, Layers, ScanEye, Sparkles, UserCheck } from "lucide-react";
import { FaJava } from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiRender,
  SiScikitlearn,
  SiStreamlit,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiUbuntu,
  SiVercel,
  SiYolo,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { EMAIL } from "../../data/siteData";
import { GlassCopyBtn } from "../common/GlassCopyBtn";

function BentoCard({
  topTitle,
  topTitleClassName = "",
  title,
  description,
  href,
  icon,
  children,
  className = "",
  bg,
}: {
  topTitle?: string;
  topTitleClassName?: string;
  title?: string;
  description?: string;
  href?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  bg?: React.ReactNode;
}) {
  const inner = (
    <>
      {bg && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          {bg}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_left_bottom,rgba(255,255,255,0.06),transparent_70%)] mix-blend-overlay" />
        </div>
      )}
      {topTitle && (
        <div className="relative z-30 top-12 lg:top-3 text-center">
          <h2
            className={`text-2xl font-semibold select-none tracking-wide md:mt-12 px-6 font-hennyPenny text-white dark:text-black bg-linear-to-b from-[#81a2fd98] to-[#7b9cda] dark:from-[#edeffd] bg-clip-text transition-transform duration-500 group-hover:-translate-y-1 ${topTitleClassName}`}
          >
            {topTitle}
          </h2>
        </div>
      )}
      <div className="absolute inset-0 z-10 pointer-events-none bg-linear-to-t from-[#0A0A0A] via-black/20 to-transparent dark:from-white dark:via-white/20" />
      <div className="relative z-20 p-6 flex flex-col gap-4 h-full">
        {children ? (
          <div className="h-full">{children}</div>
        ) : (
          <>
            {icon && (
              <div className="flex items-center justify-between">
                <div className="relative top-4 flex items-center justify-center h-12 w-12 rounded-xl overflow-hidden bg-white/10 dark:bg-black/5 backdrop-blur-xl border border-white/20 dark:border-black/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1">
                  <div className="h-10 w-10 flex items-center justify-center text-white dark:text-black">
                    {icon}
                  </div>
                </div>
              </div>
            )}
            {(title || description) && (
              <div className="mt-auto transition-all duration-500 group-hover:translate-x-1">
                {description && (
                  <p className="max-w-xs text-sm font-CodeFont text-neutral-400 dark:text-neutral-700 line-clamp-2 leading-relaxed">
                    {description}
                  </p>
                )}
                {title && (
                  <h3 className="font-alata text-lg font-semibold text-white dark:text-black tracking-wide">
                    {title}
                  </h3>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );

  const baseCls = `group relative flex flex-col justify-between overflow-hidden rounded-lg h-full bg-[#141414] dark:bg-white border border-neutral-800/30 dark:border-black/10 backdrop-blur-sm shadow-lg transition-transform duration-500 ease-out hover:-translate-y-1 ${className}`;

  if (href) {
    return (
      <Link to={href} className={baseCls}>
        {inner}
      </Link>
    );
  }
  return <div className={baseCls}>{inner}</div>;
}

function VisionLabVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-end pr-4 sm:pr-8 pt-4 pointer-events-none select-none">
      <div className="relative w-full max-w-[440px] h-[230px] rounded-2xl border border-white/15 dark:border-black/15 bg-black/55 dark:bg-white/60 backdrop-blur-xl p-4 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Header bar */}
        <div className="relative z-10 flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-CodeFont text-[10px] uppercase tracking-widest text-white/75 dark:text-black/75">
              Vision Pipeline • Active
            </span>
          </div>
          <span className="rounded-md bg-purple-500/20 border border-purple-400/30 px-2 py-0.5 font-CodeFont text-[10px] text-purple-300 dark:text-purple-700">
            YOLO + OpenCV
          </span>
        </div>

        {/* Simulated Object Detection Viewport + Model Metrics */}
        <div className="relative z-10 grid grid-cols-12 gap-3 h-[145px]">
          <div className="col-span-7 relative rounded-xl border border-cyan-400/30 bg-gradient-to-br from-purple-950/60 via-slate-900/70 to-cyan-950/50 dark:from-purple-100 dark:via-slate-100 dark:to-cyan-100 overflow-hidden flex items-center justify-center">
            {/* Bounding box 1 */}
            <div className="absolute left-3 top-4 w-24 h-16 border-2 border-cyan-400 rounded-md shadow-[0_0_12px_rgba(34,211,238,0.4)]">
              <span className="absolute -top-4 left-0 bg-cyan-400 text-black font-CodeFont text-[9px] font-bold px-1 rounded-t">
                object 0.98
              </span>
            </div>
            {/* Bounding box 2 */}
            <div className="absolute right-3 bottom-3 w-20 h-14 border-2 border-fuchsia-400 rounded-md shadow-[0_0_12px_rgba(232,121,249,0.4)]">
              <span className="absolute -top-4 left-0 bg-fuchsia-400 text-black font-CodeFont text-[9px] font-bold px-1 rounded-t">
                face 0.96
              </span>
            </div>
            <ScanEye className="w-8 h-8 text-white/25 dark:text-black/25" />
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-2">
            {[
              { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C", tag: "DL" },
              { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00", tag: "ML" },
              { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B", tag: "UI" },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.name}
                  className="flex items-center justify-between rounded-lg border border-white/10 dark:border-black/10 bg-white/5 dark:bg-black/5 px-2.5 py-2"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" style={{ color: m.color }} />
                    <span className="font-CodeFont text-[10px] text-white/90 dark:text-black/90">
                      {m.name}
                    </span>
                  </div>
                  <span className="font-CodeFont text-[9px] text-neutral-400 dark:text-neutral-600">
                    {m.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const STACK_ROW_1 = [
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "C", icon: SiC, color: "#A8B9CC" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "Java", icon: FaJava, color: "#ED8B00" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
];

const STACK_ROW_2 = [
  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
  { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
  { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
  { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
  { name: "YOLO", icon: SiYolo, color: "#00FFFF" },
  { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
];

const STACK_ROW_3 = [
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#ffffff" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#ffffff" },
  { name: "VS Code", icon: TbBrandVscode, color: "#007ACC" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "Linux", icon: SiLinux, color: "#FCC624" },
  { name: "Ubuntu", icon: SiUbuntu, color: "#E95420" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
  { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
  { name: "Render", icon: SiRender, color: "#46E3B7" },
];

function TechMarqueeRow({
  items,
  reverse = false,
}: {
  items: {
    name: string;
    icon?: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    color?: string;
    img?: string;
  }[];
  reverse?: boolean;
}) {
  const track = (
    <div
      className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]"
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <figure
            key={`${item.name}-${idx}`}
            className="group relative flex items-center justify-center gap-2 px-2 py-1.5 rounded-md overflow-hidden transition-all duration-500 dark:bg-black/5 bg-white/5 backdrop-blur-xl border dark:border-black/30 border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]"
          >
            <div className="relative z-10 drop-shadow-sm">
              {item.img ? (
                <img src={item.img} alt={item.name} className="w-3.5 h-3.5 object-contain" />
              ) : (
                Icon && <Icon className="w-3.5 h-3.5 text-white dark:text-black" style={{ color: item.color }} />
              )}
            </div>
            <figcaption className="relative z-10 text-[10px] font-semibold tracking-wider font-CodeFont text-white dark:text-black whitespace-nowrap">
              {item.name}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );

  return (
    <div className="group overflow-hidden p-1.5 [--gap:0.75rem] gap-(--gap) flex-row [--duration:28s] flex items-center justify-center w-full">
      {track}
      {track}
      {track}
    </div>
  );
}

export function BentoGridSection() {
  return (
    <section className="w-full py-10 px-4 md:py-16 md:px-5">
      <div className="grid grid-cols-6 gap-4 auto-rows-[22rem] md:auto-rows-[20rem] lg:auto-rows-[22rem] max-w-7xl mx-auto">
        {/* Card 1: AI, Machine Learning & Computer Vision (replaces Time-Zone Agnostic) */}
        <BentoCard
          href="/work"
          className="col-span-6 lg:col-span-4"
          icon={<BrainCircuit className="w-6 h-6" />}
          description="Crafting intelligent ML & computer vision systems with Python, YOLO, OpenCV & PyTorch alongside full-stack React apps."
          title="AI, Vision & Full-Stack"
          bg={
            <>
              <div className="absolute inset-0 bg-[radial-gradient(65%_55%_at_70%_40%,rgba(110,0,180,0.45),rgba(10,10,30,0.08))] blur-3xl opacity-65" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,rgba(0,160,255,0.18),transparent_60%)] opacity-60" />
              <VisionLabVisual />
            </>
          }
        />

        {/* Card 2: About Me (Portrait + Text Marquee) */}
        <BentoCard
          href="/about"
          className="col-span-6 row-span-2 md:col-span-3 md:row-span-2 lg:col-span-2 lg:row-span-2"
          icon={<UserCheck className="w-6 h-6" />}
          description="A journey, told in moments."
          title="About Me"
          bg={
            <>
              <div className="absolute inset-0 bg-slate-950/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(120,60,255,0.4),transparent_50%)] blur-3xl opacity-80" />
              <div className="absolute top-[-10%] right-[10%] w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[100px] opacity-60" />

              <div className="absolute inset-0 flex items-end justify-center overflow-hidden pt-10 z-20">
                <div className="relative w-[85%] h-[90%] md:w-[90%] lg:w-[75%] lg:h-[80%]">
                  <img
                    alt="Me"
                    src="/images/Me.png"
                    draggable={false}
                    className="w-full h-full object-cover object-bottom rounded-t-2xl select-none pointer-events-none drop-shadow-2xl"
                  />
                </div>
              </div>

              <div className="absolute top-0 w-full opacity-90">
                <div className="relative top-40 -z-10 font-Eb_Garamond flex w-full flex-col items-center justify-center overflow-hidden">
                  <div className="relative w-full text-4xl text-white dark:text-black/90 md:text-6xl md:leading-[4rem] font-bold tracking-[-0.02em]">
                    <div className="w-full overflow-hidden whitespace-nowrap flex [--gap:2.5rem] [--duration:22s]">
                      <div className="inline-flex shrink-0 items-center gap-x-6 md:gap-x-10 py-2 animate-marquee">
                        <span>Creative</span>
                        <span>Developer</span>
                        <span>Full Stack Web Developer</span>
                        <span>Problem Solver</span>
                      </div>
                      <div className="inline-flex shrink-0 items-center gap-x-6 md:gap-x-10 py-2 animate-marquee ml-10">
                        <span>Creative</span>
                        <span>Developer</span>
                        <span>Full Stack Web Developer</span>
                        <span>Problem Solver</span>
                      </div>
                    </div>
                    <div className="w-full overflow-hidden whitespace-nowrap flex [--gap:2.5rem] [--duration:26s]">
                      <div
                        className="inline-flex shrink-0 items-center gap-x-6 md:gap-x-10 py-2 animate-marquee"
                        style={{ animationDirection: "reverse" }}
                      >
                        <span>Building Modern Web Experiences</span>
                        <span>Crafting Smooth UI/UX</span>
                        <span>Always Learning</span>
                      </div>
                      <div
                        className="inline-flex shrink-0 items-center gap-x-6 md:gap-x-10 py-2 animate-marquee ml-10"
                        style={{ animationDirection: "reverse" }}
                      >
                        <span>Building Modern Web Experiences</span>
                        <span>Crafting Smooth UI/UX</span>
                        <span>Always Learning</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          }
        />

        {/* Card 3: Enthusiastic About Innovative and futuristic Tech */}
        <BentoCard
          className="col-span-6 row-span-2 md:col-span-3 md:row-span-2 lg:col-span-2 lg:row-span-2"
          topTitle="Enthusiastic About Innovative and futuristic Tech"
          topTitleClassName="relative top-10 md:top-[-30%] lg:top-5"
          bg={
            <>
              <div className="relative w-full h-full overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,180,255,0.28),rgba(120,0,255,0.18),transparent_70%)] opacity-80" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(0,255,200,0.22),transparent_55%)] blur-2xl opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                <div className="absolute inset-0 z-0 flex items-end justify-center overflow-visible">
                  <div className="relative h-[300px] w-[260px] sm:h-[310px] sm:w-[280px] md:h-80 md:w-[300px] lg:h-[340px] lg:w-[340px] rounded-xl overflow-hidden bg-gradient-to-br from-sky-500 via-cyan-500 to-teal-400 border border-white/20 shadow-[0_10px_30px_-10px_rgba(56,189,248,0.4)] transition-all duration-500 ease-out top-0 lg:top-2 md:group-hover:-translate-y-1">
                    <div className="h-full w-full p-1">
                      <div className="relative h-full w-full flex flex-col overflow-hidden rounded-lg bg-white/10 backdrop-blur-md">
                        <div className="flex items-center justify-between p-2 border-b border-white/10 bg-white/5">
                          <div className="flex gap-1">
                            <div className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
                            <div className="h-1.5 w-1.5 rounded-full bg-yellow-400/80" />
                            <div className="h-1.5 w-1.5 rounded-full bg-green-400/80" />
                          </div>
                          <div className="flex gap-2">
                            <div className="h-1 w-6 bg-white/40 rounded-full" />
                            <div className="h-1 w-6 bg-white/40 rounded-full" />
                          </div>
                        </div>
                        <div className="p-4 flex flex-col items-center justify-center text-center mt-2 gap-3">
                          <div className="h-3 w-4/5 bg-gradient-to-r from-white to-white/80 rounded-full" />
                          <div className="h-1.5 w-3/5 bg-white/60 rounded-full" />
                          <div className="mt-2 h-5 w-24 bg-gradient-to-r from-white/90 to-white/70 rounded-md border border-white/30 flex items-center justify-center">
                            <div className="h-1 w-12 bg-sky-500/30 rounded-full" />
                          </div>
                        </div>
                        <div className="flex gap-2 p-3 mt-auto">
                          {[0, 1, 2].map((i) => (
                            <div
                              key={i}
                              className="h-20 relative bottom-20 w-full bg-gradient-to-b from-white/20 to-white/5 rounded-md border border-white/10 flex flex-col p-2 gap-1.5"
                            >
                              <div
                                className={`h-4 w-4 rounded-sm ${
                                  i === 1 ? "bg-cyan-200/60" : "bg-white/40"
                                }`}
                              />
                              <div className="h-1.5 w-3/4 bg-white/30 rounded-full" />
                              <div className="h-1.5 w-1/2 bg-white/20 rounded-full" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute left-0 w-full -translate-y-1/2 z-20 opacity-90 pointer-events-none top-70 md:top-60 lg:top-70 flex flex-col gap-1">
                <TechMarqueeRow items={STACK_ROW_1} />
                <TechMarqueeRow items={STACK_ROW_2} reverse />
                <TechMarqueeRow items={STACK_ROW_3} />
              </div>
              <div className="absolute inset-0 ring-1 ring-white/10 dark:ring-black/15" />
            </>
          }
        >
          <div className="h-full" />
        </BentoCard>

        {/* Card 4: Let's build your next product, the right way */}
        <BentoCard
          className="col-span-6 lg:col-span-2 border-white/10 bg-black"
          topTitle="Let’s build your next product, the right way"
          topTitleClassName="mt-13 md:mt-16 lg:mt-22 text-white font-bold"
          bg={
            <>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-40 blur-[90px]">
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 via-transparent to-pink-600 mix-blend-screen" />
              </div>
              <div className="absolute top-0 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-transparent via-pink-500 to-transparent blur-[1px]" />
            </>
          }
        >
          <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 pb-6">
            <div className="relative w-full max-w-[280px] text-white dark:text-black font-CodeFont text-[13px] rounded-md border border-white/10 dark:border-black/20 bg-white/5 dark:bg-black/5 backdrop-blur-xl py-3 px-3 transition-all hover:bg-white/10 hover:border-pink-500/50 hover:shadow-[0_0_20px_-5px_rgba(236,72,153,0.3)] cursor-pointer">
              <GlassCopyBtn command={EMAIL} />
            </div>
          </div>
        </BentoCard>

        {/* Card 5: Real-Time Projects */}
        <BentoCard
          href="/work"
          className="col-span-6 md:col-span-6 lg:col-span-4 lg:col-start-3"
          icon={<Layers className="w-6 h-6" />}
          description="Design, motion & development experiments"
          title="Real-Time Projects"
          bg={
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,120,0.35),transparent)] blur-2xl opacity-60" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:42px_42px] opacity-30" />
              <div className="absolute left-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_25%_50%,rgba(0,180,255,0.22),transparent_60%)] opacity-60" />

              <div className="absolute top-[30%] left-3 w-[52%] hidden lg:flex gap-3 flex-wrap justify-center items-center text-xs font-CodeFont text-white dark:text-black z-10">
                {[
                  "UI Experiments",
                  "Motion Design",
                  "Micro Interactions",
                  "Animated Interfaces",
                  "Visual Systems",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-sm bg-black/10 dark:bg-white/20 backdrop-blur-md border border-white/15 dark:border-black/30 whitespace-nowrap flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 opacity-70" />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="absolute inset-0 flex items-center justify-center top-20 lg:inset-auto lg:right-0 lg:top-47 lg:-translate-y-1/2 z-20 p-4">
                <div className="relative h-[300px] w-[280px] sm:h-[310px] sm:w-[320px] md:h-[320px] md:w-[360px] rounded-xl overflow-hidden bg-gradient-to-br from-pink-500 via-rose-500 to-indigo-500 border border-white/20 shadow-[0_20px_50px_-12px_rgba(244,63,94,0.4)] transition-all duration-500 ease-out md:group-hover:scale-[1.02]">
                  <div className="h-full w-full p-1.5">
                    <div className="relative h-full w-full flex flex-col overflow-hidden rounded-lg bg-neutral-900/10 backdrop-blur-md border border-white/10">
                      <div className="flex items-center justify-between p-3 border-b border-white/10 bg-white/5">
                        <div className="flex gap-1.5">
                          <div className="h-2 w-2 rounded-full bg-red-400/90" />
                          <div className="h-2 w-2 rounded-full bg-yellow-400/90" />
                          <div className="h-2 w-2 rounded-full bg-green-400/90" />
                        </div>
                        <div className="h-1.5 w-16 bg-white/20 rounded-full" />
                      </div>
                      <div className="flex-1 flex items-center overflow-hidden relative">
                        <div className="flex gap-4 pl-4 animate-drift-x w-max">
                          {[0, 1, 2].map((i) => (
                            <div
                              key={i}
                              className={`w-[180px] shrink-0 p-3 rounded-lg border flex flex-col gap-3 backdrop-blur-sm ${
                                i === 1
                                  ? "bg-gradient-to-b from-white/20 to-white/10 border-white/20 shadow-lg scale-105"
                                  : "bg-white/10 border-white/10 opacity-80"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-white/40 to-white/10" />
                                <div className="flex flex-col gap-1">
                                  <div className="h-1.5 w-16 bg-white/60 rounded-full" />
                                  <div className="flex gap-0.5">
                                    {[0, 1, 2, 3, 4].map((s) => (
                                      <div key={s} className="h-1 w-1 rounded-full bg-yellow-400" />
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <div className="flex flex-col gap-1.5">
                                <div className="h-1.5 w-full bg-white/30 rounded-full" />
                                <div className="h-1.5 w-4/5 bg-white/30 rounded-full" />
                                <div className="h-1.5 w-2/3 bg-white/20 rounded-full" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="h-8 flex items-center justify-center gap-1.5 border-t border-white/5 bg-white/5">
                        <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
                        <div className="h-1.5 w-4 rounded-full bg-white/60" />
                        <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          }
        />
      </div>
    </section>
  );
}
