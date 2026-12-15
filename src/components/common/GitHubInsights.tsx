import { useEffect, useMemo, useState } from "react";
import { BookMarked, Star, Users } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { INITIAL_2026_CONTRIBUTIONS } from "../../data/githubFallback";
import { AuroraText } from "./AuroraText";
import { TypingText } from "./TypingText";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubStats {
  followers: number;
  stars: number;
  publicRepos: number;
  totalContributions: number;
  contributions: ContributionDay[];
}

const GITHUB_USERNAME = "NagenderSingh954";
const CURRENT_YEAR = new Date().getFullYear();

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-neutral-800/75 dark:bg-neutral-100 border border-white/[0.04] dark:border-black/[0.05]",
  1: "bg-amber-400/70 dark:bg-orange-300",
  2: "bg-orange-400 dark:bg-orange-400",
  3: "bg-orange-500 dark:bg-orange-500",
  4: "bg-orange-700 dark:bg-orange-800",
};

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function GitHubInsights({ username = GITHUB_USERNAME }: { username?: string }) {
  const [stats, setStats] = useState<GitHubStats>(() => ({
    followers: 0,
    stars: 1,
    publicRepos: 13,
    totalContributions: INITIAL_2026_CONTRIBUTIONS.reduce((sum, d) => sum + d.count, 0),
    contributions: INITIAL_2026_CONTRIBUTIONS,
  }));

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [userRes, reposRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=${CURRENT_YEAR}`),
        ]);

        const userData = userRes.ok ? await userRes.json() : null;
        const reposData = reposRes.ok ? await reposRes.json() : null;
        const contribData = contribRes.ok ? await contribRes.json() : null;

        if (cancelled) return;

        setStats((prev) => {
          const starsCount = Array.isArray(reposData)
            ? reposData.reduce((sum: number, repo: { stargazers_count?: number }) => sum + (repo.stargazers_count || 0), 0)
            : prev.stars;

          const contributions: ContributionDay[] = Array.isArray(contribData?.contributions)
            ? contribData.contributions
            : prev.contributions;

          const yearTotal = contribData?.total?.[String(CURRENT_YEAR)];
          const totalContributions =
            typeof yearTotal === "number"
              ? yearTotal
              : contributions.reduce((sum, d) => sum + d.count, 0);

          return {
            followers: typeof userData?.followers === "number" ? userData.followers : prev.followers,
            publicRepos: typeof userData?.public_repos === "number" ? userData.public_repos : prev.publicRepos,
            stars: starsCount,
            totalContributions,
            contributions,
          };
        });
      } catch {
        // Keep real 2026 snapshot if offline or rate-limited
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [username]);

  // Group daily contributions into Sunday-to-Saturday week columns
  const { weeks, monthLabels } = useMemo(() => {
    const days = stats.contributions;
    if (!days.length) {
      return {
        weeks: [] as (ContributionDay | null)[][],
        monthLabels: [] as { label: string; col: number }[],
      };
    }

    const firstDate = new Date(days[0].date + "T00:00:00");
    const leadingBlanks = firstDate.getDay(); // 0 = Sun
    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: leadingBlanks }, () => null),
      ...days,
    ];

    const cols: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      cols.push(slice);
    }

    const labels: { label: string; col: number }[] = [];
    let lastMonth = -1;
    cols.forEach((col, colIdx) => {
      const firstValid = col.find((d) => d !== null);
      if (!firstValid) return;
      const dt = new Date(firstValid.date + "T00:00:00");
      const m = dt.getMonth();
      if (m !== lastMonth) {
        labels.push({ label: MONTH_NAMES[m], col: colIdx });
        lastMonth = m;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [stats.contributions]);

  return (
    <section className="max-w-6xl w-full mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-ShadowLight tracking-tight text-white dark:text-black">
          GitHub <AuroraText className="font-Eb_Garamond italic">Insights</AuroraText>
        </h2>
        <p className="font-CodeFont text-xs sm:text-sm text-neutral-400 dark:text-neutral-600 mt-3">
          <TypingText text="Yearly Contribution Overview" />
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Contribution Graph Card */}
        <div className="lg:col-span-8 rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-white p-5 sm:p-7 shadow-lg flex flex-col justify-between">
          {/* Card Header */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <FaGithub className="w-8 h-8 text-white dark:text-black transition-transform group-hover:scale-105" />
              <div>
                <p className="font-alata text-base font-bold text-white dark:text-black group-hover:text-purple-400 dark:group-hover:text-purple-600 transition-colors">
                  @{username}
                </p>
                <p className="font-CodeFont text-xs text-neutral-400 dark:text-neutral-600">
                  Contribution Graph
                </p>
              </div>
            </a>

            <div className="text-right">
              <p className="font-alata text-2xl sm:text-3xl font-bold text-white dark:text-black leading-none">
                {stats.totalContributions}
              </p>
              <p className="font-CodeFont text-[10px] tracking-widest uppercase text-neutral-400 dark:text-neutral-600 mt-1">
                {CURRENT_YEAR} TOTAL
              </p>
            </div>
          </div>

          {/* Graph Grid */}
          <div className="overflow-x-auto pb-2">
            <div className="w-full min-w-[540px]">
              {/* Month labels */}
              <div className="relative h-5 mb-1.5 ml-8 text-[11px] font-CodeFont text-neutral-400 dark:text-neutral-600">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.col}`}
                    style={{ left: `${(m.col / Math.max(weeks.length, 1)) * 100}%` }}
                    className="absolute top-0"
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              {/* Day labels + Columns */}
              <div className="flex gap-2 items-stretch">
                <div className="flex flex-col justify-between py-0.5 text-[10px] font-CodeFont text-neutral-400 dark:text-neutral-600 w-6 shrink-0">
                  <span className="opacity-0 leading-none">S</span>
                  <span className="leading-none">Mon</span>
                  <span className="opacity-0 leading-none">T</span>
                  <span className="leading-none">Wed</span>
                  <span className="opacity-0 leading-none">T</span>
                  <span className="leading-none">Fri</span>
                  <span className="opacity-0 leading-none">S</span>
                </div>

                <div
                  className="grid flex-1 gap-[2px]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {weeks.map((week, wi) => (
                    <div key={wi} className="flex flex-col gap-[2px]">
                      {week.map((day, di) =>
                        day ? (
                          <div
                            key={day.date}
                            title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                            className={`w-full aspect-square rounded-[2px] ${
                              LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                            } transition-transform hover:scale-125`}
                          />
                        ) : (
                          <div key={`blank-${wi}-${di}`} className="w-full aspect-square" />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="mt-5 pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-CodeFont text-neutral-400 dark:text-neutral-600">
            <span>
              {stats.totalContributions} contributions in {CURRENT_YEAR}
            </span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className={`w-3 h-3 rounded-[2px] inline-block ${LEVEL_CLASSES[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Right: 3 Stacked Stat Cards */}
        <div className="lg:col-span-4 flex flex-col gap-4 justify-between">
          {/* Followers */}
          <a
            href={`https://github.com/${username}?tab=followers`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex-1 overflow-hidden rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-white p-6 shadow-lg flex items-center justify-between hover:-translate-y-0.5 transition-transform"
          >
            <div>
              <p className="font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 mb-2">
                Followers
              </p>
              <p className="font-alata text-3xl sm:text-4xl font-bold text-pink-500">
                {stats.followers}
              </p>
            </div>
            <Users className="w-16 h-16 text-pink-500/15 dark:text-pink-500/20 transition-transform group-hover:scale-110" />
          </a>

          {/* GitHub Stars */}
          <a
            href={`https://github.com/${username}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex-1 overflow-hidden rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-white p-6 shadow-lg flex items-center justify-between hover:-translate-y-0.5 transition-transform"
          >
            <div>
              <p className="font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 mb-2">
                GitHub Stars
              </p>
              <p className="font-alata text-3xl sm:text-4xl font-bold text-amber-500">
                {stats.stars}
              </p>
            </div>
            <Star className="w-16 h-16 text-amber-500/15 dark:text-amber-500/20 fill-amber-500/15 transition-transform group-hover:scale-110" />
          </a>

          {/* Public Repos */}
          <a
            href={`https://github.com/${username}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex-1 overflow-hidden rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-white p-6 shadow-lg flex items-center justify-between hover:-translate-y-0.5 transition-transform"
          >
            <div>
              <p className="font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 mb-2">
                Public Repos
              </p>
              <p className="font-alata text-3xl sm:text-4xl font-bold text-emerald-500">
                {stats.publicRepos}
              </p>
            </div>
            <BookMarked className="w-16 h-16 text-emerald-500/15 dark:text-emerald-500/20 transition-transform group-hover:scale-110" />
          </a>
        </div>
      </div>
    </section>
  );
}
