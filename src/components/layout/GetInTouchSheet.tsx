import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, MessageSquare, X } from "lucide-react";
import { FaEnvelope } from "react-icons/fa";
import { EMAIL, SOCIALS } from "../../data/siteData";
import { SocialIcon } from "../common/SocialIcon";
import { DownloadResumeBtn } from "../common/DownloadResumeBtn";
import { triggerToast } from "../../lib/utils";

export function GetInTouchSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleContactPage = () => {
    onClose();
    navigate("/contact");
  };

  const handleEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      triggerToast("Email Copied", EMAIL);
    } catch {
      // ignore
    }
    window.location.href = `mailto:${EMAIL}`;
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center transition-all duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        tabIndex={-1}
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Get In Touch"
        className={`relative w-full max-w-md bg-[#0a0a0a]/95 dark:bg-[#fafafa]/95 backdrop-blur-2xl border-t border-x border-white/[0.08] dark:border-black/[0.08] rounded-t-3xl shadow-[0_-40px_100px_-15px_rgba(0,0,0,0.9)] px-5 pt-4 pb-10 transform transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="pointer-events-none absolute -top-px left-1/2 h-px w-32 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/30 dark:via-black/20 to-transparent" />
        <div className="mx-auto mb-5 h-1 w-9 rounded-full bg-white/15 dark:bg-black/15" />

        <header className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-CodeFont text-[15px] font-semibold text-white dark:text-black tracking-tight">
              Get in Touch
            </h2>
            <p className="mt-0.5 text-[11px] font-CodeFont text-white/35 dark:text-black/35 tracking-wide">
              Pick a way to connect
            </p>
          </div>
          <button
            aria-label="Close sheet"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/6 dark:bg-black/6 border border-white/8 dark:border-black/8 text-white/40 dark:text-black/40 hover:bg-white/12 dark:hover:bg-black/12 hover:text-white dark:hover:text-black active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </header>

        <div className="mb-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleContactPage}
            className="group relative flex flex-col gap-3 rounded-2xl border border-white/8 dark:border-black/8 bg-white/[0.04] dark:bg-black/[0.04] p-4 text-left overflow-hidden hover:border-purple-500/30 dark:hover:border-purple-500/20 hover:bg-white/[0.07] dark:hover:bg-black/[0.07] active:scale-[0.97] transition-all duration-200 cursor-pointer"
          >
            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.08),transparent_70%)]" />
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 dark:text-purple-600 ring-1 ring-purple-500/20 group-hover:bg-purple-500/18 group-hover:ring-purple-500/35 transition-all duration-200">
              <MessageSquare className="h-[15px] w-[15px]" />
            </span>
            <span className="relative flex flex-col gap-0.5">
              <span className="font-CodeFont text-[12.5px] font-semibold text-white dark:text-black leading-tight">
                Contact Me
              </span>
              <span className="font-CodeFont text-[10.5px] text-white/35 dark:text-black/35 leading-tight">
                Send a message
              </span>
            </span>
            <ArrowRight className="absolute bottom-4 right-4 h-3.5 w-3.5 text-white/20 dark:text-black/20 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
          </button>

          <button
            type="button"
            onClick={handleEmail}
            className="group relative flex flex-col gap-3 rounded-2xl border border-white/8 dark:border-black/8 bg-white/[0.04] dark:bg-black/[0.04] p-4 text-left overflow-hidden hover:border-sky-500/30 dark:hover:border-sky-500/20 hover:bg-white/[0.07] dark:hover:bg-black/[0.07] active:scale-[0.97] transition-all duration-200 cursor-pointer"
          >
            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.08),transparent_70%)]" />
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 dark:text-sky-600 ring-1 ring-sky-500/20 group-hover:bg-sky-500/18 group-hover:ring-sky-500/35 transition-all duration-200">
              <FaEnvelope className="h-[15px] w-[15px]" />
            </span>
            <span className="relative flex flex-col gap-0.5">
              <span className="font-CodeFont text-[12.5px] font-semibold text-white dark:text-black leading-tight">
                Email Me
              </span>
              <span className="font-CodeFont text-[10.5px] text-white/35 dark:text-black/35 leading-tight truncate max-w-[90%]">
                {EMAIL}
              </span>
            </span>
            <ArrowRight className="absolute bottom-4 right-4 h-3.5 w-3.5 text-white/20 dark:text-black/20 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
          </button>
        </div>

        <div className="mb-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/8 dark:to-black/8" />
          <span className="font-CodeFont text-[9px] tracking-[0.15em] text-white/25 dark:text-black/25 uppercase">
            Also find me on
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/8 dark:to-black/8" />
        </div>

        <footer className="flex flex-wrap items-center justify-center gap-4">
          {SOCIALS.map((s) => (
            <SocialIcon key={s.name} iconName={s.icon} url={s.url} name={s.name} />
          ))}
          <div className="h-4 w-px bg-white/10 dark:bg-black/10" />
          <DownloadResumeBtn />
        </footer>
      </section>
    </div>
  );
}
