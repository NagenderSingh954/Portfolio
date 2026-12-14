import { Link } from "react-router-dom";
import { BrainCircuit, CheckCircle2, Code2, Layers } from "lucide-react";
import { AuroraText } from "../components/common/AuroraText";
import { DownloadResumeBtn } from "../components/common/DownloadResumeBtn";
import { GlassCopyBtn } from "../components/common/GlassCopyBtn";
import { GlassyButton } from "../components/common/GlassyButton";
import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { SubpageHeaderBg } from "../components/common/SubpageHeaderBg";
import { Footer } from "../components/layout/Footer";
import { EMAIL } from "../data/siteData";

const SERVICES = [
  {
    icon: Code2,
    title: "Full-Stack Web Apps",
    desc: "End-to-end applications built with React, TypeScript, Node.js, Express, MySQL, PostgreSQL, and MongoDB.",
  },
  {
    icon: BrainCircuit,
    title: "AI, ML & Computer Vision",
    desc: "Intelligent models and interactive demos powered by Python, TensorFlow, PyTorch, Scikit-learn, OpenCV, YOLO, and Streamlit.",
  },
  {
    icon: Layers,
    title: "UI/UX & Design Systems",
    desc: "Pixel-perfect interfaces with Tailwind CSS, Framer Motion, ShadCN, and responsive mobile-first layouts.",
  },
];

export function HireMePage() {
  return (
    <main className="relative bg-[#0A0A0A] dark:bg-white w-full min-h-screen overflow-hidden">
      <ProgressiveBlur position="top" />
      <SubpageHeaderBg />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-36 pb-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-500/10 border border-green-500/30 px-3 py-1 text-xs font-CodeFont text-green-400 dark:text-green-600 mb-5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Available for Internships, Full-Time &amp; Freelance
          </div>

          <h1 className="font-Eb_Garamond text-4xl md:text-6xl text-white dark:text-black mb-5">
            Let&apos;s Build Something <AuroraText className="italic">Remarkable</AuroraText>
          </h1>

          <p className="font-CodeFont text-sm md:text-base text-neutral-400 dark:text-neutral-700 max-w-2xl mx-auto leading-relaxed">
            I&apos;m Nagender Singh — a 3rd Year BSc IT student &amp; Full Stack Developer focused on
            crafting fast, intelligent, and visually memorable digital products.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <GlassyButton className="font-alata">Contact Me</GlassyButton>
            </Link>
            <DownloadResumeBtn />
            <GlassCopyBtn
              command={EMAIL}
              className="text-slate-200 dark:text-black font-CodeFont text-sm w-auto"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.title}
                className="rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 p-6 flex flex-col gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 dark:text-purple-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h2 className="font-alata text-lg text-white dark:text-black">{srv.title}</h2>
                <p className="font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 leading-relaxed">
                  {srv.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-white/10 dark:border-black/10 bg-white/[0.03] dark:bg-black/[0.03] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-alata text-lg text-white dark:text-black flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              Ready to collaborate on web &amp; AI/ML projects
            </p>
            <p className="font-CodeFont text-xs text-neutral-400 dark:text-neutral-600">
              Full-Stack React / Node.js • Python, TensorFlow, PyTorch, OpenCV &amp; YOLO
            </p>
          </div>
          <Link
            to="/work"
            className="px-4 py-2 rounded-xl bg-white/10 dark:bg-black/10 text-white dark:text-black text-xs font-CodeFont hover:bg-white/20 transition"
          >
            Browse Case Studies →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
