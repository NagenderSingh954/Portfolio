import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { RiGeminiFill } from "react-icons/ri";
import { PROJECTS, type ProjectItem } from "../../data/siteData";
import { cn } from "../../lib/utils";
import { AuroraText } from "../common/AuroraText";
import { StackIcon } from "../common/StackIcon";

const STAR_COLORS = [
  "text-rose-400 dark:text-rose-600",
  "text-violet-400 dark:text-violet-600",
  "text-amber-400 dark:text-amber-600",
  "text-emerald-400 dark:text-emerald-600",
  "text-blue-400 dark:text-blue-600",
];

function ProjectCardMedia({ project }: { project: ProjectItem }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [zoomed]);

  return (
    <>
      <div className="relative w-full">
        <div className="relative w-full rounded-2xl border border-white/15 dark:border-black/15 bg-black dark:bg-white p-1.5 md:p-2 shadow-2xl">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-900">
            <img
              src={project.thumbnail}
              alt={project.title}
              draggable={false}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </div>
        <Link
          to={`/work/${project.slug}`}
          className="absolute inset-0 z-20"
          aria-label={project.title}
        />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setZoomed(true);
          }}
          aria-label={`Preview ${project.title}`}
          className="absolute bottom-4 right-4 z-30 rounded-lg bg-black/60 dark:bg-white/80 backdrop-blur-md border border-white/15 dark:border-black/15 px-2.5 py-1 text-[10px] font-CodeFont text-white dark:text-black hover:bg-black/80 transition cursor-pointer"
        >
          Zoom
        </button>
      </div>

      {createPortal(
        <AnimatePresence>
          {zoomed && (
            <div
              className="fixed inset-0 z-[9999] flex items-center justify-center cursor-zoom-out"
              onClick={() => setZoomed(false)}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 dark:bg-white/95"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                className="relative z-10 w-full h-full p-3 md:p-6 flex items-center justify-center"
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="max-w-[95vw] max-h-[92vh] object-contain rounded-xl shadow-2xl"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

export function FeaturedWorkSection({
  headingLevel = "h2",
}: {
  headingLevel?: "h1" | "h2";
}) {
  const HeadingTag = headingLevel;

  return (
    <section className="relative w-full text-white pt-20 pb-32">
      <div className="text-center mb-28 px-4">
        <span className="text-[13px] sm:text-[15px] md:text-[17px] font-CodeFont tracking-wide dark:text-neutral-700 text-neutral-400">
          CASE STUDIES
        </span>
        <HeadingTag className="mt-3 text-4xl dark:text-black text-white md:text-6xl font-Eb_Garamond italic">
          Featured{" "}
          <AuroraText className="font-Eb_Garamond italic">Work</AuroraText>
        </HeadingTag>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-16 lg:pt-12">
          {PROJECTS.map((project, index) => {
            const starCls = STAR_COLORS[index % STAR_COLORS.length];
            const features = project.content?.features ?? [];
            return (
              <motion.article
                key={project._id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className={cn(
                  "relative w-full min-h-[50vh] lg:min-h-[68vh] flex flex-col gap-6",
                  "md:flex-row md:items-start lg:grid lg:grid-cols-[1.2fr_1fr] lg:gap-24"
                )}
              >
                <div className="relative w-full">
                  <div className="sticky top-24 flex justify-center md:justify-start">
                    <div className="relative w-full max-w-[820px] lg:-translate-x-8">
                      <ProjectCardMedia project={project} />
                    </div>
                  </div>
                </div>

                <div className="relative w-full flex justify-center md:justify-start">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-md flex flex-col justify-center"
                  >
                    <div className="mb-4">
                      <Link to={`/work/${project.slug}`} className="block w-fit">
                        <h3 className="text-xl md:text-2xl font-bold font-alata mb-2 text-white dark:text-neutral-900 hover:text-purple-400 dark:hover:text-purple-600 transition-colors">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="text-sm leading-relaxed font-CodeFont line-clamp-3 text-neutral-400 dark:text-neutral-600">
                        {project.description}
                      </p>
                    </div>

                    {features.length > 0 && (
                      <div className="flex flex-col gap-4">
                        {features.slice(0, 3).map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <RiGeminiFill className={cn("w-4 h-4 shrink-0", starCls)} />
                            <span className="text-[10px] uppercase tracking-wider font-CodeFont text-neutral-400 dark:text-neutral-700">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {project.stacks.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2 max-w-full">
                        {project.stacks.map((st, idx) => (
                          <figure
                            key={`${st.name}-${idx}`}
                            className="inline-flex items-center gap-1.5 h-6 sm:h-7 px-2 sm:px-2.5 rounded-md backdrop-blur-xl whitespace-nowrap bg-white/10 dark:bg-black/10 border border-white/15 dark:border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                          >
                            <StackIcon
                              icon={st.icon}
                              className="h-3 w-3 md:h-4 md:w-4 shrink-0"
                              style={{ color: st.color ?? "currentColor" }}
                            />
                            <figcaption className="text-[9px] md:text-[10px] font-semibold tracking-wide font-CodeFont uppercase leading-none text-neutral-300 dark:text-neutral-700">
                              {st.name}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}

                    {/* Live Demo & GitHub Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {(() => {
                        const liveUrl = project.liveLink || project.ctaLink;
                        return liveUrl ? (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-white text-black dark:bg-black dark:text-white px-4 py-2 text-xs font-CodeFont font-semibold hover:opacity-90 active:scale-95 transition"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            {project.ctaText || "Live Demo"}
                          </a>
                        ) : (
                          <span
                            title="Live link coming soon"
                            className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white/50 dark:bg-black/10 dark:text-black/50 border border-white/15 dark:border-black/15 px-4 py-2 text-xs font-CodeFont font-semibold cursor-not-allowed select-none"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            {project.ctaText || "Live Demo"}
                          </span>
                        );
                      })()}

                      {project.githubLink ? (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 dark:border-black/20 bg-white/5 dark:bg-black/5 text-white dark:text-black px-4 py-2 text-xs font-CodeFont font-semibold hover:bg-white/15 dark:hover:bg-black/10 active:scale-95 transition"
                        >
                          <FiGithub className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      ) : (
                        <span
                          title="GitHub link coming soon"
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 dark:border-black/15 bg-white/5 dark:bg-black/5 text-white/40 dark:text-black/40 px-4 py-2 text-xs font-CodeFont font-semibold cursor-not-allowed select-none"
                        >
                          <FiGithub className="w-3.5 h-3.5" />
                          GitHub
                        </span>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
