import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { RiGeminiFill } from "react-icons/ri";
import { AuroraText } from "../components/common/AuroraText";
import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { StackIcon } from "../components/common/StackIcon";
import { SubpageHeaderBg } from "../components/common/SubpageHeaderBg";
import { Footer } from "../components/layout/Footer";
import { PROJECTS } from "../data/siteData";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];

  return (
    <main className="relative bg-[#0A0A0A] dark:bg-white w-full min-h-screen overflow-hidden">
      <ProgressiveBlur position="top" />
      <SubpageHeaderBg />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-20">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-CodeFont text-neutral-400 dark:text-neutral-600 hover:text-white dark:hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Work
        </Link>

        <span className="block font-CodeFont text-xs uppercase tracking-[0.2em] text-purple-400 dark:text-purple-600 mb-3">
          CASE STUDY
        </span>
        <h1 className="font-Eb_Garamond text-4xl md:text-6xl text-white dark:text-black mb-6 leading-tight">
          {project.title.split(" - ")[0]}{" "}
          {project.title.includes(" - ") && (
            <AuroraText className="italic">{project.title.split(" - ")[1]}</AuroraText>
          )}
        </h1>

        <p className="font-CodeFont text-sm md:text-base text-neutral-300 dark:text-neutral-700 leading-relaxed max-w-3xl mb-8">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 mb-10">
          {(() => {
            const liveUrl = project.liveLink || project.ctaLink;
            return liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-black dark:bg-black dark:text-white px-5 py-2.5 text-sm font-alata hover:opacity-90 transition"
              >
                <ExternalLink className="w-4 h-4" /> {project.ctaText || "Live Demo"}
              </a>
            ) : (
              <span
                title="Live link coming soon"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white/50 dark:bg-black/10 dark:text-black/50 border border-white/15 dark:border-black/15 px-5 py-2.5 text-sm font-alata cursor-not-allowed select-none"
              >
                <ExternalLink className="w-4 h-4" /> {project.ctaText || "Live Demo"}
              </span>
            );
          })()}
          {project.githubLink ? (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 dark:border-black/20 text-white dark:text-black px-5 py-2.5 text-sm font-alata hover:bg-white/10 dark:hover:bg-black/10 transition"
            >
              <FiGithub className="w-4 h-4" /> GitHub
            </a>
          ) : (
            <span
              title="GitHub link coming soon"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 dark:border-black/15 text-white/40 dark:text-black/40 px-5 py-2.5 text-sm font-alata cursor-not-allowed select-none"
            >
              <FiGithub className="w-4 h-4" /> GitHub
            </span>
          )}
        </div>

        <div className="rounded-2xl border border-white/15 dark:border-black/15 bg-black dark:bg-white p-2 shadow-2xl mb-12">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full aspect-video object-cover rounded-xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-2xl border border-white/10 dark:border-black/10 bg-white/[0.03] dark:bg-black/[0.03] p-6">
            <h2 className="font-alata text-xl text-white dark:text-black mb-4">Key Highlights</h2>
            <div className="space-y-4">
              {project.content.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <RiGeminiFill className="w-4 h-4 shrink-0 text-purple-400 mt-1" />
                  <p className="text-xs sm:text-sm font-CodeFont text-neutral-300 dark:text-neutral-700 leading-relaxed">
                    {feat}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 dark:border-black/10 bg-white/[0.03] dark:bg-black/[0.03] p-6">
            <h2 className="font-alata text-xl text-white dark:text-black mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2.5">
              {project.stacks.map((st, idx) => (
                <div
                  key={`${st.name}-${idx}`}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 dark:bg-black/10 border border-white/15 dark:border-black/20"
                >
                  <StackIcon icon={st.icon} className="w-4 h-4" style={{ color: st.color }} />
                  <span className="text-xs font-CodeFont text-neutral-200 dark:text-neutral-800">
                    {st.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
