import React from "react";
import { FaJava } from "react-icons/fa";
import { MdAnimation } from "react-icons/md";
import { RiShieldKeyholeLine } from "react-icons/ri";
import {
  SiC,
  SiCloudinary,
  SiCplusplus,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiSass,
  SiScikitlearn,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiUbuntu,
} from "react-icons/si";
import { TbBrandRedux } from "react-icons/tb";
import { AuroraText } from "../common/AuroraText";
import { TypingText } from "../common/TypingText";

// Deduplicated combined skills & tools list
const TOOLS: { name: string; icon: React.ComponentType<{ className?: string }> }[] = [

  { name: "C++", icon: SiCplusplus },
  { name: "Java", icon: FaJava },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Sass", icon: SiSass },
  { name: "Framer Motion", icon: MdAnimation },
  { name: "Redux", icon: TbBrandRedux },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "MySQL", icon: SiMysql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Python", icon: SiPython },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Cloudinary", icon: SiCloudinary },
  { name: "JWT", icon: RiShieldKeyholeLine },
  { name: "Git", icon: SiGit },
  { name: "C", icon: SiC },
  { name: "TensorFlow", icon: SiTensorflow },
  { name: "PyTorch", icon: SiPytorch },
  { name: "Scikit-learn", icon: SiScikitlearn },
  { name: "GitHub", icon: SiGithub },
  { name: "Figma", icon: SiFigma },
  { name: "Ubuntu", icon: SiUbuntu },
];

export function SkillsToolsSection() {
  return (
    <section
      id="skills"
      className="relative bg-[#0A0A0A] dark:bg-white flex min-h-screen w-full items-center justify-center overflow-hidden py-20 md:py-10"
    >
      <div className="absolute inset-0 z-10 m-auto h-[350px] w-full max-w-[800px] animate-spin-slow bg-[conic-gradient(from_200deg_at_50%_50%,#7c3aed_0%,#ec4899_50%,#7c3aed_100%)] opacity-25 blur-[120px] pointer-events-none" />

      <div className="container mx-auto flex flex-col items-center justify-center px-4 relative z-20">
        <div className="mb-12 text-center md:mb-16 animate-fade-in-up">
          <h2
            style={{
              fontSize: "clamp(2.2rem, 6vw, 3.5rem)",
              textShadow: "rgba(255, 255, 255, 0.05) 0px 4px 8px, rgba(255, 255, 255, 0.25) 0px 8px 30px",
            }}
            className="text-4xl font-ShadowLight tracking-tight text-white dark:text-black sm:text-5xl"
          >
            Skills<span className="font-Eb_Garamond"> &amp; </span>
            <AuroraText className="font-Eb_Garamond italic">Tools</AuroraText>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-neutral-400 dark:text-neutral-700 md:text-lg">
            <TypingText
              className="font-CodeFont"
              text="Tools Behind the Magic: From code to deployment—tools that bring digital visions to life."
            />
          </p>
        </div>

        <div className="flex w-full flex-wrap justify-center gap-3 sm:gap-3.5 animate-fade-in-up opacity-0 [animation-delay:200ms] max-w-5xl">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                title={tool.name}
                className="group relative flex h-14 w-14 items-center justify-center rounded-2xl border border-neutral-700/50 dark:border-neutral-300 bg-neutral-900/70 dark:bg-neutral-100/90 backdrop-blur-md sm:h-16 sm:w-16 transition-transform duration-300 hover:scale-110 hover:-translate-y-1 cursor-pointer shadow-sm hover:shadow-lg"
              >
                <Icon className="h-7 w-7 text-neutral-300 dark:text-neutral-800 sm:h-8 sm:w-8" />
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-white dark:bg-black px-2 py-0.5 text-[10px] font-CodeFont text-black dark:text-white opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  {tool.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
