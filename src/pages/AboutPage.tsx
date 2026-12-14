import { useMemo } from "react";
import { Award, GraduationCap } from "lucide-react";
import { AuroraText } from "../components/common/AuroraText";
import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { SubpageHeaderBg } from "../components/common/SubpageHeaderBg";
import { TypingText } from "../components/common/TypingText";
import { MoreAboutMeSection } from "../components/home/MoreAboutMeSection";
import { Footer } from "../components/layout/Footer";
import { EDUCATION } from "../data/siteData";

function GitHubContributionMock() {
  const weeks = useMemo(() => {
    const levels = [0, 1, 2, 3, 4];
    return Array.from({ length: 52 }, (_, w) =>
      Array.from({ length: 7 }, (_, d) => {
        const seed = (w * 7 + d * 13 + 5) % 17;
        if (seed < 5) return levels[0];
        if (seed < 10) return levels[1];
        if (seed < 13) return levels[2];
        if (seed < 15) return levels[3];
        return levels[4];
      })
    );
  }, []);

  const colorMap: Record<number, string> = {
    0: "bg-neutral-800/80 dark:bg-neutral-200",
    1: "bg-purple-900/70 dark:bg-purple-200",
    2: "bg-purple-700/80 dark:bg-purple-300",
    3: "bg-purple-500 dark:bg-purple-500",
    4: "bg-fuchsia-400 dark:bg-purple-700",
  };

  return (
    <section className="max-w-5xl w-full mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <p className="font-CodeFont text-xs uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-600 mb-2">
          <TypingText text="Yearly Contribution Overview" />
        </p>
        <h2 className="font-Eb_Garamond text-3xl md:text-5xl text-white dark:text-black">
          GitHub <AuroraText className="italic">Insights</AuroraText>
        </h2>
      </div>

      <div className="rounded-2xl border border-white/10 dark:border-black/10 bg-white/[0.03] dark:bg-black/[0.03] p-5 sm:p-8 backdrop-blur-md overflow-x-auto">
        <div className="flex gap-1.5 min-w-[680px] justify-center">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1.5">
              {week.map((lvl, di) => (
                <div
                  key={di}
                  title={`${lvl * 2} contributions`}
                  className={`w-3 h-3 rounded-[3px] ${colorMap[lvl]} transition-transform hover:scale-125`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs font-CodeFont text-neutral-400 dark:text-neutral-600">
          <a
            href="https://github.com/nagendersingh954"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white dark:hover:text-black underline"
          >
            @nagendersingh954 on GitHub
          </a>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((l) => (
              <span key={l} className={`w-3 h-3 rounded-[3px] inline-block ${colorMap[l]}`} />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}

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

        <GitHubContributionMock />
      </div>

      <Footer />
    </main>
  );
}
