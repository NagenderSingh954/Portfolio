import React, { useState } from "react";
import { Pin, Send } from "lucide-react";
import { AuroraText } from "../components/common/AuroraText";
import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { SubpageHeaderBg } from "../components/common/SubpageHeaderBg";
import { Footer } from "../components/layout/Footer";
import { GUESTBOOK_ENTRIES, type GuestbookEntry } from "../data/siteData";
import { triggerToast } from "../lib/utils";

const GRADIENTS = [
  "from-purple-500 to-pink-500",
  "from-sky-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-amber-400 to-orange-500",
  "from-rose-500 to-indigo-500",
];

export function GuestbookPage() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = localStorage.getItem("guestbook-entries");
      if (saved) return [...JSON.parse(saved), ...GUESTBOOK_ENTRIES];
    } catch {
      // ignore
    }
    return GUESTBOOK_ENTRIES;
  });
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const newEntry: GuestbookEntry = {
      id: Date.now().toString(),
      author: author.trim() || "Visitor",
      message: message.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      gradient: GRADIENTS[entries.length % GRADIENTS.length],
    };
    const next = [newEntry, ...entries];
    setEntries(next);
    try {
      const customOnly = next.filter(
        (item) => !GUESTBOOK_ENTRIES.some((orig) => orig.id === item.id)
      );
      localStorage.setItem("guestbook-entries", JSON.stringify(customOnly));
    } catch {
      // ignore
    }
    setAuthor("");
    setMessage("");
    triggerToast("Note Pinned", "Thanks for signing the guestbook!");
  };

  return (
    <main className="relative bg-[#0A0A0A] dark:bg-white w-full min-h-screen overflow-hidden">
      <ProgressiveBlur position="top" />
      <SubpageHeaderBg />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-36 pb-20">
        <div className="text-center mb-14">
          <p className="font-CodeFont text-xs tracking-[0.25em] text-neutral-400 dark:text-neutral-700 mb-3">
            GUESTBOOK
          </p>
          <h1 className="font-Eb_Garamond text-4xl md:text-6xl text-white dark:text-black mb-4">
            Leave your <AuroraText className="italic">mark</AuroraText>
          </h1>
          <p className="font-CodeFont text-sm text-neutral-400 dark:text-neutral-700 max-w-lg mx-auto">
            Pin a note on the board. Say hi, share a thought, or just vibe.
          </p>
        </div>

        {/* Note Form */}
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto mb-14 rounded-2xl border border-white/10 dark:border-black/15 bg-white/[0.04] dark:bg-black/[0.04] p-6 backdrop-blur-xl shadow-xl"
        >
          <div className="flex items-center gap-2 text-xs font-CodeFont text-purple-400 dark:text-purple-600 mb-4">
            <Pin className="w-3.5 h-3.5" />
            <span>&quot;Join the board...&quot;</span>
          </div>
          <div className="grid grid-cols-1 gap-3">
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name (optional)"
              className="rounded-xl bg-black/40 dark:bg-white/70 border border-white/10 dark:border-black/15 px-4 py-2.5 text-sm font-CodeFont text-white dark:text-black outline-none focus:border-purple-500/50"
            />
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a note..."
              className="rounded-xl bg-black/40 dark:bg-white/70 border border-white/10 dark:border-black/15 px-4 py-2.5 text-sm font-CodeFont text-white dark:text-black outline-none focus:border-purple-500/50 resize-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-black dark:bg-black dark:text-white px-5 py-2.5 text-xs font-CodeFont font-semibold hover:opacity-90 transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Pin Note
              </button>
            </div>
          </div>
        </form>

        {/* Wall */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="break-inside-avoid rounded-2xl border border-white/10 dark:border-black/10 bg-[#141414] dark:bg-neutral-50 p-5 shadow-md hover:-translate-y-0.5 transition-transform"
            >
              <p className="font-CodeFont text-sm text-white/90 dark:text-black/90 whitespace-pre-line leading-relaxed mb-4">
                &ldquo;{entry.message}&rdquo;
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-white/10 dark:border-black/10">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-full bg-gradient-to-tr ${
                      entry.gradient || "from-purple-500 to-pink-500"
                    } flex items-center justify-center text-[11px] font-bold text-white`}
                  >
                    {entry.author.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-alata text-xs text-white dark:text-black">
                    — {entry.author}
                  </span>
                </div>
                <span className="font-CodeFont text-[10px] text-neutral-400 dark:text-neutral-600">
                  {entry.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
