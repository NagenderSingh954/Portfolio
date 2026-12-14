import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cloud, Sun, Users } from "lucide-react";
import { IoCheckmarkCircle } from "react-icons/io5";
import { CommandPalette, type WeatherInfo } from "./CommandPalette";

const GREETINGS = [
  "Hello👋",
  "नमस्ते👋",
  "नमस्कार🙏",
  "Hola👋",
  "Bonjour👋",
  "Ciao👋",
  "Hallo👋",
  "Olá👋",
  "Привет👋",
  "こんにちは👋",
  "안녕하세요👋",
  "Merhaba👋",
  "Hej👋",
  "Hei👋",
  "Sawubona👋",
  "Habari👋",
];

type Mode = "greeting" | "weather" | "visitors" | "toast";

export function DynamicIsland() {
  const [mode, setMode] = useState<Mode>("greeting");
  const [visitors] = useState<number>(1428);
  const [open, setOpen] = useState(false);
  const [originRect, setOriginRect] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const [toastTitle, setToastTitle] = useState("");
  const [toastDesc, setToastDesc] = useState("");
  const [weather] = useState<WeatherInfo>({
    temp: 26,
    location: "Indore, IN",
    condition: "Clear",
  });
  const [timeLabel, setTimeLabel] = useState("");
  const [timeGreeting, setTimeGreeting] = useState("");
  const [greetIdx, setGreetIdx] = useState(0);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      setTimeLabel(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
      const hr = new Date().getHours();
      if (hr < 5) setTimeGreeting("Good Night 🌙");
      else if (hr < 12) setTimeGreeting("Good Morning ✨");
      else if (hr < 18) setTimeGreeting("Good Afternoon ☀️");
      else setTimeGreeting("Good Evening 🌙");
    };
    updateClock();
    const t = setInterval(updateClock, 10000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (mode !== "greeting") return;
    const t = setInterval(() => setGreetIdx((i) => (i + 1) % GREETINGS.length), 1500);
    return () => clearInterval(t);
  }, [mode]);

  useEffect(() => {
    const onToast = (e: Event) => {
      const ce = e as CustomEvent<{ title: string; description?: string }>;
      setToastTitle(ce.detail.title);
      setToastDesc(ce.detail.description || "");
      setMode("toast");
      setTimeout(() => {
        setMode((curr) => (curr === "toast" ? "greeting" : curr));
      }, 4000);
    };
    window.addEventListener("dynamic-island-toast", onToast);
    return () => window.removeEventListener("dynamic-island-toast", onToast);
  }, []);

  useEffect(() => {
    const order: Mode[] = ["greeting", "weather", "visitors"];
    const t = setInterval(() => {
      setMode((curr) => {
        if (curr === "toast") return curr;
        return order[(order.indexOf(curr) + 1) % order.length];
      });
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const weatherIcon = useMemo(() => {
    if (weather.condition.toLowerCase() === "clear") {
      return <Sun className="w-[15px] h-[15px] shrink-0 text-yellow-400 animate-[spin_10s_linear_infinite]" />;
    }
    return <Cloud className="w-[15px] h-[15px] shrink-0 text-slate-300" />;
  }, [weather.condition]);

  return (
    <>
      <motion.div
        ref={pillRef}
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30, mass: 1 }}
        onClick={() => {
          const rect = pillRef.current?.getBoundingClientRect();
          if (rect) {
            setOriginRect({ x: rect.left, y: rect.top, width: rect.width, height: rect.height });
          }
          setOpen(true);
        }}
        className="group flex items-center gap-1.5 px-3 py-4.5 h-[30px] rounded-xl backdrop-blur-md bg-white/5 dark:bg-black/8 border border-white/10 dark:border-black/15 text-[11px] text-white/90 dark:text-black cursor-pointer hover:bg-white/10 dark:hover:bg-black/14 transition-colors select-none overflow-hidden w-max min-w-[135px]"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {mode === "greeting" && (
            <motion.div
              key="greeting"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-1 whitespace-nowrap font-CodeFont font-semibold overflow-hidden"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={greetIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block will-change-transform"
                >
                  {GREETINGS[greetIdx]},
                </motion.span>
              </AnimatePresence>
              <span className="opacity-90 hidden sm:inline">{timeGreeting}</span>
            </motion.div>
          )}

          {mode === "weather" && (
            <motion.div
              key="weather"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-1.5 whitespace-nowrap font-CodeFont"
            >
              {weatherIcon}
              <span className="font-semibold">{Math.round(weather.temp)}°C</span>
              <span className="w-px h-3 bg-white/20 dark:bg-black/20 shrink-0" />
              <span className="opacity-70 max-w-[80px] truncate">{weather.location}</span>
              <span className="w-px h-3 bg-white/20 dark:bg-black/20 shrink-0 hidden sm:inline-block" />
              <span className="opacity-80 hidden sm:inline">{timeLabel}</span>
            </motion.div>
          )}

          {mode === "visitors" && (
            <motion.div
              key="visitors"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-1.5 whitespace-nowrap font-CodeFont"
            >
              <Users className="w-[15px] h-[15px] shrink-0" />
              <span className="font-semibold">{visitors.toLocaleString()}</span>
              <span className="w-px h-3 bg-white/20 dark:bg-black/20 shrink-0" />
              <span className="opacity-70 uppercase tracking-wider text-[10px]">Visitors</span>
            </motion.div>
          )}

          {mode === "toast" && (
            <motion.div
              key="toast"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 whitespace-nowrap font-CodeFont"
            >
              <IoCheckmarkCircle className="w-[14px] h-[14px] text-green-500" />
              <span className="font-semibold text-green-500 dark:text-green-600">{toastTitle}</span>
              {toastDesc && (
                <div className="flex items-center gap-2">
                  <span className="w-px h-3 bg-white/20 dark:bg-black/20 shrink-0" />
                  <span className="opacity-80 max-w-[120px] sm:max-w-none truncate">{toastDesc}</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <span className="ml-1 rounded-md border border-white/15 dark:border-black/25 bg-white/5 dark:bg-black/8 px-1.5 py-0.5 font-CodeFont text-[10px] leading-none text-white/70 dark:text-black/75 group-hover:border-white/30 dark:group-hover:border-black/35 transition-colors">
          ⌘K
        </span>
      </motion.div>

      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        openOriginRect={originRect}
        weather={weather}
        timeLabel={timeLabel}
        visitorCount={visitors}
      />
    </>
  );
}
