import { Award, GraduationCap } from "lucide-react";
import { AuroraText } from "../components/common/AuroraText";
import { GitHubInsights } from "../components/common/GitHubInsights";
import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { SubpageHeaderBg } from "../components/common/SubpageHeaderBg";
import { MoreAboutMeSection } from "../components/home/MoreAboutMeSection";
import { Footer } from "../components/layout/Footer";
import { EDUCATION } from "../data/siteData";

export function AboutPage() {
  return (
    <main className="relative bg-[#0A0A0A] dark:bg-white w-full min-h-screen overflow-hidden">
      <ProgressiveBlur position="top" />
      <SubpageHeaderBg />

      <div className="relative z-10 pt-10">
        <MoreAboutMeSection />

        {/* Education Section */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="text-center mb-14">
            <p className="font-CodeFont text-xs uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-600 mb-2">
              ACADEMICS
            </p>
            <h2 className="font-Eb_Garamond text-3xl md:text-5xl text-white dark:text-black">
              🎓 <AuroraText className="italic">Education</AuroraText>
            </h2>
          </div>

          <div className="space-y-6">
            {EDUCATION.map((edu) => (
              <div
                key={edu._id}
                className="rounded-2xl border border-white/10 dark:border-black/10 bg-white/[0.03] dark:bg-black/[0.03] p-6 sm:p-8 backdrop-blur-md hover:border-purple-500/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 dark:text-purple-600 border border-purple-500/20">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-alata text-xl text-white dark:text-black">{edu.title}</h3>
                      <p className="font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 mt-0.5">
                        {edu.institution} ({edu.boardOrUniversity}) • {edu.date}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start sm:self-center rounded-xl bg-purple-500/15 border border-purple-500/30 px-3.5 py-1.5 font-CodeFont text-xs font-semibold text-purple-300 dark:text-purple-700">
                    <Award className="w-3.5 h-3.5" />
                    <span>
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-sm font-CodeFont text-neutral-400 dark:text-neutral-700 list-disc pl-5 mb-5">
                  {edu.highlights.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {edu.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-[11px] font-CodeFont bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 text-neutral-300 dark:text-neutral-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <GitHubInsights username="NagenderSingh954" />
      </div>

      <Footer />
    </main>
  );
}
