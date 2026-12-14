import { AuroraText } from "../components/common/AuroraText";
import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { SubpageHeaderBg } from "../components/common/SubpageHeaderBg";
import { Footer } from "../components/layout/Footer";
import { EMAIL, RESUME_URL, SOCIALS } from "../data/siteData";

function PageShell({
  label,
  title,
  highlight,
  children,
}: {
  label: string;
  title: string;
  highlight: string;
  children: React.ReactNode;
}) {
  return (
    <main className="relative bg-[#0A0A0A] dark:bg-white w-full min-h-screen overflow-hidden">
      <ProgressiveBlur position="top" />
      <SubpageHeaderBg />
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-36 pb-20">
        <div className="text-center mb-12">
          <p className="font-CodeFont text-xs tracking-[0.25em] text-neutral-400 dark:text-neutral-700 mb-3 uppercase">
            {label}
          </p>
          <h1 className="font-Eb_Garamond text-4xl md:text-6xl text-white dark:text-black">
            {title} <AuroraText className="italic">{highlight}</AuroraText>
          </h1>
        </div>
        {children}
      </div>
      <Footer />
    </main>
  );
}

export function UsesPage() {
  const sections = [
    {
      title: "Development & AI/ML",
      items: [
        "Python, C, C++, Java & TypeScript",
        "TensorFlow, PyTorch, Scikit-learn, OpenCV, YOLO & Streamlit",
        "React, Next.js, Tailwind CSS v4, Node.js & Express",
        "MySQL, MongoDB, PostgreSQL & Git",
      ],
    },
    {
      title: "Productivity & Workflow",
      items: [
        "VS Code & Linux / Ubuntu",
        "Notion, Google Docs & Figma",
        "Vercel, Netlify, Render & Postman",
        "Spotify for deep focus",
      ],
    },
  ];
  return (
    <PageShell label="WORKSPACE" title="Tools I" highlight="Use">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 p-6"
          >
            <h2 className="font-alata text-xl text-white dark:text-black mb-4">{s.title}</h2>
            <ul className="space-y-2.5 font-CodeFont text-xs text-neutral-400 dark:text-neutral-700 list-disc pl-5">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function BucketListPage() {
  const goals = [
    { done: true, text: "Build and ship full-stack developer platforms like CodeArena" },
    { done: true, text: "Maintain a 9.0+ GPA in BSc Information Technology" },
    { done: false, text: "Deploy real-time YOLO + OpenCV computer vision products at scale" },
    { done: false, text: "Contribute to major open-source AI & React repositories" },
    { done: false, text: "Speak at a developer or AI engineering meetup" },
  ];
  return (
    <PageShell label="GOALS" title="Bucket" highlight="List">
      <div className="space-y-3">
        {goals.map((g, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 px-5 py-4"
          >
            <span
              className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] ${
                g.done
                  ? "bg-purple-500 border-purple-500 text-white"
                  : "border-white/30 dark:border-black/30"
              }`}
            >
              {g.done ? "✓" : ""}
            </span>
            <span className="font-CodeFont text-sm text-neutral-300 dark:text-neutral-800">
              {g.text}
            </span>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function AttributionPage() {
  return (
    <PageShell label="CREDITS" title="Site" highlight="Attribution">
      <div className="rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 p-6 sm:p-8 space-y-4 font-CodeFont text-xs sm:text-sm text-neutral-400 dark:text-neutral-700 leading-relaxed">
        <p>Built with React, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, and React Icons.</p>
        <p>Typography: Alata, EB Garamond, Henny Penny, Shadows Into Light, and Source Code Pro.</p>
      </div>
    </PageShell>
  );
}

export function LinksPage() {
  return (
    <PageShell label="CONNECT" title="All" highlight="Links">
      <div className="max-w-md mx-auto space-y-3">
        {SOCIALS.map((s) => (
          <a
            key={s.name}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 px-5 py-3.5 text-sm font-alata text-white dark:text-black hover:border-purple-500/40 transition"
          >
            <span>{s.name}</span>
            <span className="font-CodeFont text-xs text-neutral-400">↗</span>
          </a>
        ))}
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 px-5 py-3.5 text-sm font-alata text-white dark:text-black hover:border-purple-500/40 transition"
        >
          <span>Download CV</span>
          <span className="font-CodeFont text-xs text-neutral-400">PDF ↗</span>
        </a>
        <a
          href={`mailto:${EMAIL}`}
          className="flex items-center justify-between rounded-xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 px-5 py-3.5 text-sm font-alata text-white dark:text-black hover:border-purple-500/40 transition"
        >
          <span>Email</span>
          <span className="font-CodeFont text-xs text-neutral-400">{EMAIL}</span>
        </a>
      </div>
    </PageShell>
  );
}

export function LegalPage({ type }: { type: "privacy" | "terms" }) {
  return (
    <PageShell
      label="LEGAL"
      title={type === "privacy" ? "Privacy" : "Terms of"}
      highlight={type === "privacy" ? "Policy" : "Use"}
    >
      <div className="rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 p-6 sm:p-8 space-y-4 font-CodeFont text-xs sm:text-sm text-neutral-400 dark:text-neutral-700 leading-relaxed">
        {type === "privacy" ? (
          <>
            <p>
              This portfolio website respects your privacy and collects no personal tracking data
              beyond standard browser preferences (such as dark/light theme choice stored locally).
            </p>
            <p>For questions, reach out at {EMAIL}.</p>
          </>
        ) : (
          <>
            <p>All content, case studies, and visual layouts on this site are provided for portfolio showcase purposes.</p>
            <p>External links open third-party platforms governed by their own terms.</p>
          </>
        )}
      </div>
    </PageShell>
  );
}
