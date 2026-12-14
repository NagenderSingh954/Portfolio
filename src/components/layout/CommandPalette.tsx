import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BriefcaseBusiness,
  Cloud,
  CloudLightning,
  CloudRain,
  Command,
  Compass,
  CornerDownLeft,
  Download,
  Folder,
  Handshake,
  HeartHandshake,
  House,
  Laptop,
  Link as LinkIcon,
  Mail,
  MapPinOff,
  MessageSquare,
  Search,
  Snowflake,
  Sparkles,
  Sun,
  Target,
  User,
  Users,
} from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { IoLogoInstagram } from "react-icons/io";
import { PROJECTS, RESUME_URL, SOCIALS } from "../../data/siteData";

export interface WeatherInfo {
  temp: number;
  location: string;
  condition: string;
}

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  group: "Navigation" | "Actions" | "Projects";
  keywords: string[];
  hotkeys?: string[];
  external?: boolean;
}

const githubUrl = SOCIALS.find((s) => s.name === "GitHub")?.url || "https://github.com/nagendersingh954";
const linkedinUrl =
  SOCIALS.find((s) => s.name === "LinkedIn")?.url || "https://www.linkedin.com/in/nagender-singh-3a4b89221/";
const instagramUrl = SOCIALS.find((s) => s.name === "Instagram")?.url || "https://www.instagram.com/nagender.s_/";

const STATIC_ITEMS: CommandItem[] = [
  {
    id: "nav-home",
    title: "Home",
    subtitle: "Go to landing section and hero experience",
    href: "/",
    group: "Navigation",
    keywords: ["home", "landing", "hero", "overview"],
    hotkeys: ["Mod+1"],
  },
  {
    id: "nav-about",
    title: "About",
    subtitle: "Read personal story, education and background",
    href: "/about",
    group: "Navigation",
    keywords: ["about", "bio", "education", "journey"],
    hotkeys: ["Mod+2"],
  },
  {
    id: "nav-work",
    title: "Work",
    subtitle: "Browse featured projects and case studies",
    href: "/work",
    group: "Navigation",
    keywords: ["work", "projects", "case studies", "portfolio"],
    hotkeys: ["Mod+3"],
  },
  {
    id: "nav-hire",
    title: "Hire Me",
    subtitle: "Check collaboration intent and contact options",
    href: "/hireme",
    group: "Navigation",
    keywords: ["hire", "contact", "collab", "work together"],
    hotkeys: ["Mod+4"],
  },
  {
    id: "action-contact",
    title: "Contact Me",
    subtitle: "Send a message directly via the contact form",
    href: "/contact",
    group: "Actions",
    keywords: ["contact", "message", "email", "reach out"],
    hotkeys: ["Mod+Shift+C"],
  },
  {
    id: "action-guestbook",
    title: "Guestbook",
    subtitle: "Leave a message in the public guestbook",
    href: "/guestbook",
    group: "Actions",
    keywords: ["guestbook", "message", "feedback", "community"],
    hotkeys: ["Mod+Shift+G"],
  },
  {
    id: "action-github",
    title: "Open GitHub",
    subtitle: "Visit GitHub profile in a new tab",
    href: githubUrl,
    group: "Actions",
    keywords: ["github", "repositories", "code", "open source"],
    hotkeys: ["Mod+Shift+O"],
    external: true,
  },
  {
    id: "action-download-cv",
    title: "Download CV",
    subtitle: "Open resume and download the latest CV",
    href: RESUME_URL,
    group: "Actions",
    keywords: ["cv", "resume", "download", "profile", "experience"],
    hotkeys: ["Mod+Shift+D"],
    external: true,
  },
  {
    id: "nav-bucketlist",
    title: "Bucket List",
    subtitle: "Check out my goals, dreams and bucket list",
    href: "/bucketlist",
    group: "Navigation",
    keywords: ["bucket list", "goals", "dreams", "future"],
  },
  {
    id: "nav-uses",
    title: "Uses",
    subtitle: "Software, hardware and tools I use",
    href: "/uses",
    group: "Navigation",
    keywords: ["uses", "setup", "gear", "software", "hardware", "tools"],
  },
  {
    id: "nav-attribution",
    title: "Attribution",
    subtitle: "Credits and attributions for resources used",
    href: "/attribution",
    group: "Navigation",
    keywords: ["attribution", "credits", "thanks", "resources"],
  },
  {
    id: "nav-links",
    title: "Links",
    subtitle: "Quick access to all my important links",
    href: "/links",
    group: "Navigation",
    keywords: ["links", "socials", "connect", "tree"],
  },
  {
    id: "action-linkedin",
    title: "Open LinkedIn",
    subtitle: "Visit my LinkedIn profile in a new tab",
    href: linkedinUrl,
    group: "Actions",
    keywords: ["linkedin", "social", "connect", "network"],
    external: true,
  },
  {
    id: "action-instagram",
    title: "Open Instagram",
    subtitle: "Follow me on Instagram",
    href: instagramUrl,
    group: "Actions",
    keywords: ["instagram", "social", "photos", "follow"],
    external: true,
  },
  {
    id: "nav-privacy",
    title: "Privacy Policy",
    subtitle: "Read the Privacy Policy",
    href: "/privacy-policy",
    group: "Navigation",
    keywords: ["privacy", "policy", "legal", "data"],
  },
  {
    id: "nav-terms",
    title: "Terms of Use",
    subtitle: "Read the Terms of Use",
    href: "/terms-of-use",
    group: "Navigation",
    keywords: ["terms", "conditions", "legal", "use"],
  },
];

const GROUPS: Array<"Navigation" | "Actions" | "Projects"> = [
  "Navigation",
  "Actions",
  "Projects",
];

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Navigation: Compass,
  Actions: Sparkles,
  Projects: BriefcaseBusiness,
};

const ITEM_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "nav-home": House,
  "nav-about": User,
  "nav-work": BriefcaseBusiness,
  "nav-hire": Handshake,
  "nav-bucketlist": Target,
  "nav-uses": Laptop,
  "nav-attribution": HeartHandshake,
  "nav-links": LinkIcon,
  "action-contact": Mail,
  "action-guestbook": MessageSquare,
  "action-github": FiGithub,
  "action-linkedin": FiLinkedin,
  "action-instagram": IoLogoInstagram,
  "action-download-cv": Download,
};

const INPUT_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT", "BUTTON"]);

function formatTokens(hotkey: string, isMac: boolean) {
  const map: Record<string, string> = {
    mod: isMac ? "⌘" : "Ctrl",
    meta: isMac ? "⌘" : "Win",
    ctrl: "Ctrl",
    shift: isMac ? "⇧" : "Shift",
    alt: isMac ? "⌥" : "Alt",
    option: isMac ? "⌥" : "Alt",
    enter: isMac ? "↵" : "Enter",
    escape: "Esc",
    arrowup: isMac ? "↑" : "Up",
    arrowdown: isMac ? "↓" : "Down",
  };
  return hotkey.split("+").map((part) => map[part.toLowerCase()] ?? part.toUpperCase());
}

function getItemIcon(item: CommandItem) {
  if (ITEM_ICONS[item.id]) return ITEM_ICONS[item.id];
  if (item.id.startsWith("project-") || item.group === "Projects") return Folder;
  if (item.group === "Navigation") return Compass;
  return Sparkles;
}

function KeyToken({ token }: { token: string }) {
  const cls = "size-3";
  if (token === "⌘") return <Command className={cls} strokeWidth={2.2} />;
  if (token === "↵" || token === "Enter") return <CornerDownLeft className={cls} strokeWidth={2.2} />;
  if (token === "↑" || token === "Up" || token === "⇧") return <ArrowUp className={cls} strokeWidth={2.2} />;
  if (token === "↓" || token === "Down") return <ArrowDown className={cls} strokeWidth={2.2} />;
  return <>{token}</>;
}

export function CommandPalette({
  open,
  onOpenChange,
  openOriginRect = null,
  weather = null,
  weatherError = false,
  timeLabel = "",
  visitorCount = null,
}: {
  open: boolean;
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
  openOriginRect?: { x: number; y: number; width: number; height: number } | null;
  weather?: WeatherInfo | null;
  weatherError?: boolean;
  timeLabel?: string;
  visitorCount?: number | null;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const isMac = useMemo(() => {
    if (typeof navigator === "undefined") return false;
    const p = navigator.platform.toLowerCase();
    const u = navigator.userAgent.toLowerCase();
    return p.includes("mac") || p.includes("iphone") || p.includes("ipad") || u.includes("mac os");
  }, []);

  const isTouch = useMemo(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0),
    []
  );

  const bounds = useMemo(() => {
    if (typeof window === "undefined") {
      return {
        from: { left: 0, top: 0, width: 148, height: 34, borderRadius: 999 },
        to: { left: 100, top: 112, width: 768, height: 500, borderRadius: 24 },
      };
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    const top = w >= 640 ? 112 : 96;
    const panelW = Math.min(768, w - 2 * (w >= 640 ? 32 : 12));
    const left = (w - panelW) / 2;
    const panelH = Math.min(Math.max(h - top - 20, 420), Math.floor(0.84 * h));
    const origin = openOriginRect ?? { x: left + (panelW - 148) / 2, y: top - 26, width: 148, height: 34 };
    return {
      from: { left: origin.x, top: origin.y, width: origin.width, height: origin.height, borderRadius: 999 },
      to: { left, top, width: panelW, height: panelH, borderRadius: 24 },
    };
  }, [openOriginRect]);

  const projectItems = useMemo<CommandItem[]>(
    () =>
      PROJECTS.map((p) => ({
        id: `project-${p._id}`,
        title: p.title,
        subtitle: p.description || "Open project details",
        href: `/work/${p.slug}`,
        group: "Projects",
        keywords: [p.title, p.description, "project", "work", ...p.stacks.map((s) => s.name)]
          .join(" ")
          .split(" ")
          .filter(Boolean),
      })),
    []
  );

  const allItems = useMemo(() => [...STATIC_ITEMS, ...projectItems], [projectItems]);
  const quickActionItems = useMemo(() => STATIC_ITEMS.filter((i) => i.hotkeys?.length), []);
  const quickChips = useMemo(() => quickActionItems.slice(0, 6), [quickActionItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter((item) =>
      [item.title, item.subtitle, ...item.keywords].join(" ").toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const safeActiveIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0;

  const grouped = useMemo(() => {
    let offset = 0;
    return GROUPS.map((group) => {
      const items = filtered
        .filter((item) => item.group === group)
        .map((item) => ({ item, flatIndex: offset++ }));
      return { group, items };
    }).filter((g) => g.items.length > 0);
  }, [filtered]);

  const selectItem = useCallback(
    (item: CommandItem) => {
      onOpenChange(false);
      setQuery("");
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        navigate(item.href);
      }
    },
    [onOpenChange, navigate]
  );

  useEffect(() => {
    if (!open) return;
    const el = rowRefs.current[safeActiveIndex];
    if (el && listRef.current) {
      el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    }
  }, [safeActiveIndex, open, filtered.length]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange((prev) => !prev);
        return;
      }
      if (open) {
        if (e.key === "Escape") {
          e.preventDefault();
          onOpenChange(false);
          return;
        }
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
          return;
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
          return;
        }
        if (e.key === "Enter") {
          const item = filtered[safeActiveIndex];
          if (item) {
            e.preventDefault();
            selectItem(item);
          }
          return;
        }
      }
      const target = e.target;
      if (target instanceof HTMLElement && (target.isContentEditable || INPUT_TAGS.has(target.tagName))) {
        return;
      }
      const match = STATIC_ITEMS.find((item) =>
        item.hotkeys?.some((hk) => {
          const parts = hk.toLowerCase().split("+");
          const key = parts.pop();
          if (!key) return false;
          const mod = parts.includes("mod");
          const shift = parts.includes("shift");
          if (mod && !e.metaKey && !e.ctrlKey) return false;
          if (!mod && (e.metaKey || e.ctrlKey)) return false;
          if (shift !== e.shiftKey) return false;
          return e.key.toLowerCase() === key;
        })
      );
      if (match) {
        e.preventDefault();
        selectItem(match);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, onOpenChange, open, selectItem, safeActiveIndex]);

  const weatherIcon = useMemo(() => {
    if (weatherError) return <MapPinOff className="size-3.5 text-red-400" />;
    if (!weather) return <Cloud className="size-3.5 glass-ink-tertiary" />;
    const cond = weather.condition.toLowerCase();
    if (cond === "clear") return <Sun className="size-3.5 text-yellow-400" />;
    if (cond === "rain" || cond === "drizzle") return <CloudRain className="size-3.5 text-blue-400" />;
    if (cond === "snow") return <Snowflake className="size-3.5 text-cyan-300" />;
    if (cond === "thunderstorm") return <CloudLightning className="size-3.5 text-yellow-300" />;
    return <Cloud className="size-3.5 text-slate-300" />;
  }, [weather, weatherError]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[95]"
        >
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute inset-0 bg-black/56 dark:bg-black/42 backdrop-blur-[20px]"
            aria-label="Close command center"
          />
          <motion.div
            initial={{ ...bounds.from, opacity: 0, scale: 0.95, filter: "blur(8px)" }}
            animate={{ ...bounds.to, opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ ...bounds.from, opacity: 0, scale: 0.95, filter: "blur(8px)" }}
            transition={{ type: "spring", stiffness: 380, damping: 34, mass: 0.8 }}
            style={{ position: "fixed" }}
            className="glass-panel isolate overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.15)] dark:shadow-[0_0_40px_rgba(0,0,0,0.4)]"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, delay: 0.08 } }}
              exit={{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.15 } }}
              className="relative h-full flex flex-col"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-transparent dark:from-white/[0.14]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-px rounded-[22px] border border-white/12 dark:border-white/34"
              />

              <div className="relative border-b border-white/14 dark:border-white/26 px-4 sm:px-6 py-4 sm:py-4.5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="glass-ink-primary font-alata text-[17px] sm:text-[19px] leading-tight">
                      Super Dynamic Island
                    </p>
                    <p className="glass-ink-secondary font-CodeFont text-[11px] sm:text-xs leading-relaxed">
                      Search everything and launch actions with keyboard shortcuts
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    className="glass-chip glass-ink-secondary inline-flex items-center gap-1 rounded-lg px-2 py-1.5 font-CodeFont text-[11px] text-slate-200 dark:text-slate-800 shadow-sm hover:bg-white/16 dark:hover:bg-white/26 transition-colors"
                    aria-label="Close command center"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {!isTouch && (
                        <kbd className="glass-ink-primary rounded-md border border-white/20 dark:border-white/35 bg-white/14 dark:bg-white/22 text-white/95 dark:text-slate-900 px-1.5 py-0.5">
                          Esc
                        </kbd>
                      )}
                      Close
                    </span>
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <div className="glass-chip glass-ink-secondary inline-flex max-w-full items-center gap-2 rounded-lg px-2.5 py-1.5 font-CodeFont text-[11px] text-slate-200 dark:text-slate-800 shadow-sm">
                    {weatherIcon}
                    {weatherError ? (
                      <span className="truncate">Weather unavailable</span>
                    ) : weather ? (
                      <>
                        <span className="font-semibold">{Math.round(weather.temp)}°C</span>
                        <span className="opacity-60">•</span>
                        <span className="truncate max-w-[95px]">{weather.location}</span>
                        {timeLabel && (
                          <>
                            <span className="opacity-60">•</span>
                            <span>{timeLabel}</span>
                          </>
                        )}
                      </>
                    ) : (
                      <span className="opacity-75">Fetching weather...</span>
                    )}
                  </div>

                  <div className="glass-chip glass-ink-secondary hidden sm:inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 font-CodeFont text-[11px] text-slate-200 dark:text-slate-800 shadow-sm">
                    <Sparkles className="size-3.5 text-slate-300 dark:text-slate-700" />
                    <span className="font-medium text-slate-200 dark:text-slate-800">
                      {quickActionItems.length} quick actions
                    </span>
                  </div>

                  {visitorCount !== null && (
                    <div className="glass-chip glass-ink-secondary hidden sm:inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 font-CodeFont text-[11px] text-slate-200 dark:text-slate-800 shadow-sm">
                      <Users className="size-3.5 text-slate-300 dark:text-slate-700" />
                      <span className="font-medium text-slate-200 dark:text-slate-800">
                        {visitorCount.toLocaleString()} visitors
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="relative border-b border-white/12 dark:border-white/24 px-4 sm:px-6 py-4 bg-white/[0.04] dark:bg-white/[0.08]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 glass-ink-tertiary" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setActiveIndex(0);
                    }}
                    placeholder="Search pages, projects, actions..."
                    className="glass-chip glass-ink-primary w-full rounded-lg py-2.5 pl-9 pr-4 text-sm font-CodeFont outline-none placeholder:text-slate-200/60 dark:placeholder:text-slate-700/65 focus:border-white/32 dark:focus:border-white/58 focus:bg-white/16 dark:focus:bg-white/34 shadow-sm transition-[border-color,background-color,box-shadow]"
                  />
                </div>

                <div className="mt-3.5">
                  <div className="glass-ink-tertiary mb-2.5 flex items-center justify-between font-CodeFont text-[11px] text-slate-300/90 dark:text-slate-700">
                    <span className="uppercase tracking-[0.15em]">Quick actions</span>
                    <span className="tabular-nums">
                      {filtered.length ? safeActiveIndex + 1 : 0}/{filtered.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickChips.map((item) => {
                      const Icon = getItemIcon(item);
                      return (
                        <button
                          key={item.id}
                          onClick={() => selectItem(item)}
                          className="glass-chip glass-ink-primary inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[11px] sm:text-xs font-CodeFont hover:bg-white/18 dark:hover:bg-white/32 active:scale-[0.98] transition-all cursor-pointer"
                        >
                          <Icon className="size-3.5 shrink-0 text-slate-100 dark:text-slate-800" strokeWidth={2.2} />
                          <span className="truncate max-w-[120px]">{item.title}</span>
                          {!isTouch && item.hotkeys?.[0] && (
                            <span className="flex items-center gap-1">
                              {formatTokens(item.hotkeys[0], isMac).map((tok) => (
                                <kbd
                                  key={`${item.id}-${tok}`}
                                  className="rounded-md border border-white/20 dark:border-white/34 text-white/90 dark:text-slate-800 px-1 leading-none py-0.5 text-[10px]"
                                >
                                  <KeyToken token={tok} />
                                </kbd>
                              ))}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="relative border-b border-white/12 dark:border-white/24 px-4 sm:px-6 py-2.5 bg-white/[0.02] dark:bg-white/[0.06]">
                <div className="glass-ink-tertiary flex items-center justify-between font-CodeFont text-[11px] text-slate-300/90 dark:text-slate-700">
                  <span className="uppercase tracking-[0.15em]">
                    {filtered.length} result{filtered.length === 1 ? "" : "s"}
                  </span>
                  {isTouch ? (
                    <span className="text-[10px] uppercase tracking-[0.12em] opacity-80">Tap to open</span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5">
                      <kbd className="rounded-md border border-white/20 dark:border-white/34 bg-white/12 dark:bg-white/22 text-white/90 dark:text-slate-800 px-1.5 py-0.5 leading-none">
                        <KeyToken token="↑" />
                      </kbd>
                      <kbd className="rounded-md border border-white/20 dark:border-white/34 bg-white/12 dark:bg-white/22 text-white/90 dark:text-slate-800 px-1.5 py-0.5 leading-none">
                        <KeyToken token="↓" />
                      </kbd>
                      <kbd className="rounded-md border border-white/20 dark:border-white/34 bg-white/12 dark:bg-white/22 text-white/90 dark:text-slate-800 px-1.5 py-0.5 leading-none">
                        <KeyToken token="↵" />
                      </kbd>
                    </span>
                  )}
                </div>
              </div>

              <div
                ref={listRef}
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain custom-scroll px-2.5 py-2.5"
              >
                {filtered.length === 0 ? (
                  <div className="py-14 text-center">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/16 dark:border-white/45 bg-white/8 dark:bg-white/48 shadow-sm">
                      <Search className="size-4 glass-ink-secondary" />
                    </div>
                    <p className="glass-ink-primary font-alata text-lg">No results found</p>
                    <p className="glass-ink-secondary mt-2 font-CodeFont text-xs">
                      Try searching with route name, project name, or tech stack
                    </p>
                  </div>
                ) : (
                  grouped.map((g) => {
                    const GroupIcon = GROUP_ICONS[g.group] || Compass;
                    return (
                      <div key={g.group} className="mb-2">
                        <div className="px-3 pb-1 pt-2.5 flex items-center gap-1.5">
                          <GroupIcon className="size-3.5 glass-ink-tertiary" />
                          <p className="glass-ink-tertiary font-CodeFont text-[11px] uppercase tracking-wider">
                            {g.group}
                          </p>
                        </div>
                        <div className="space-y-1">
                          {g.items.map(({ item, flatIndex: idx }) => {
                            const isActive = idx === safeActiveIndex;
                            const Icon = getItemIcon(item);
                            return (
                              <button
                                key={item.id}
                                ref={(el) => {
                                  rowRefs.current[idx] = el;
                                }}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={() => selectItem(item)}
                                className={`glass-row group w-full text-left rounded-xl px-3 py-2.5 transition-all duration-300 ease-out relative overflow-hidden cursor-pointer ${
                                  isActive
                                    ? "scale-[1.015] !bg-white/20 dark:!bg-white/40 !border-white/40 dark:!border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.12)] z-10"
                                    : "opacity-75 hover:opacity-100"
                                }`}
                              >
                                {isActive && (
                                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent dark:from-white/20 pointer-events-none" />
                                )}
                                <div className="relative flex items-center justify-between gap-3 z-10">
                                  <div className="flex items-start gap-2.5 min-w-0">
                                    <span
                                      className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md border transition-all duration-300 ${
                                        isActive
                                          ? "border-white/40 bg-white/20 dark:border-white/60 dark:bg-white/40 shadow-sm scale-110"
                                          : "border-white/20 dark:border-white/34 bg-white/12 dark:bg-white/24"
                                      }`}
                                    >
                                      <Icon
                                        className={`size-4 transition-all duration-300 ${
                                          isActive
                                            ? "text-white dark:text-black scale-110"
                                            : "text-slate-100 dark:text-slate-800"
                                        }`}
                                        strokeWidth={isActive ? 2.5 : 2.2}
                                      />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="font-alata text-sm transition-all duration-300 glass-ink-primary">
                                        {item.title}
                                      </p>
                                      <p
                                        className={`mt-0.5 font-CodeFont text-xs line-clamp-1 transition-all duration-300 ${
                                          isActive ? "glass-ink-primary opacity-90" : "glass-ink-secondary"
                                        }`}
                                      >
                                        {item.subtitle}
                                      </p>
                                    </div>
                                  </div>
                                  {item.hotkeys?.[0] && !isTouch && (
                                    <span className="hidden sm:flex items-center gap-1">
                                      {formatTokens(item.hotkeys[0], isMac).map((tok) => (
                                        <kbd
                                          key={`${item.id}-${tok}`}
                                          className={`rounded-md border px-1.5 py-0.5 font-CodeFont text-[10px] transition-all duration-300 ${
                                            isActive
                                              ? "glass-ink-primary border-white/40 bg-white/20 dark:border-white/60 dark:bg-white/40 shadow-sm scale-105"
                                              : "glass-ink-secondary border-white/20 dark:border-white/34 bg-white/12 dark:bg-white/22 text-white/90 dark:text-slate-800"
                                          }`}
                                        >
                                          <KeyToken token={tok} />
                                        </kbd>
                                      ))}
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="glass-ink-secondary relative border-t border-white/12 dark:border-white/24 px-4 sm:px-6 py-2.5 flex items-center justify-between text-[11px] text-slate-200 dark:text-slate-800 font-CodeFont bg-white/[0.04] dark:bg-white/[0.08]">
                {isTouch ? (
                  <>
                    <span className="inline-flex items-center gap-1.5">
                      <ArrowUpDown className="size-3.5" />
                      Scroll
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="size-3.5" />
                      Tap command
                    </span>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5">
                      <ArrowUpDown className="size-3.5" />
                      Navigate
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CornerDownLeft className="size-3.5" />
                      Open
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
