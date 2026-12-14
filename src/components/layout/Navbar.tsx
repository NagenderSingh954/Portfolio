import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Home, Mail, MessageSquare, Moon, PanelBottomClose, Sun, User } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { DynamicIsland } from "./DynamicIsland";
import { GetInTouchSheet } from "./GetInTouchSheet";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Hire Me", href: "/hireme" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 font-alata" aria-label="Main navigation">
        <div className="relative max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          {/* Logo */}
          <div className="flex items-center flex-1 z-20">
            <Link to="/" aria-label="Nagender Singh - Home">
              <img
                alt="Nagender Singh - Home"
                src="/images/logo.png"
                className="w-[45px] h-[45px] object-contain select-none block dark:hidden"
              />
              <img
                alt="Nagender Singh - Home"
                src="/images/Darklogo.png"
                className="w-[45px] h-[45px] object-contain select-none hidden dark:block"
              />
            </Link>
          </div>

          {/* Center Desktop Navigation */}
          <ul className="hidden xl:flex items-center gap-1 text-[13px] backdrop-blur-md bg-white/5 dark:bg-black/10 border border-white/10 dark:border-black/10 rounded-lg px-2 py-1 z-20">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    isActive(item.href)
                      ? "text-purple-500 dark:text-purple-600 bg-[#fffeff0c] dark:bg-black/10"
                      : "text-white/90 dark:text-black hover:bg-white/10 dark:hover:bg-black/10"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="px-3 py-1 rounded-lg text-white dark:text-black bg-white/10 hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/20 border border-white/20 dark:border-black/20 active:scale-95 transition cursor-pointer"
              >
                Contact Me
              </button>
            </li>
          </ul>

          {/* Right: Dynamic Island + Theme Toggle */}
          <div className="flex items-center gap-3 flex-1 justify-end z-20">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 xl:static xl:translate-x-0 xl:translate-y-0">
              <DynamicIsland />
            </div>

            <div className="flex items-center">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-all bg-transparent shadow-none hover:bg-white/10 dark:hover:bg-black/10 w-9 h-9 p-0 relative text-white dark:text-black overflow-hidden z-50 cursor-pointer"
              >
                {resolvedTheme === "light" ? (
                  <Moon className="w-4 h-4 transition-transform duration-300" />
                ) : (
                  <Sun className="w-4 h-4 transition-transform duration-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Floating Dock */}
      <div className="xl:hidden">
        <div className="fixed bottom-4 right-4 z-50 xl:hidden items-end flex flex-col gap-3">
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.92 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-2 mb-1"
              >
                {[
                  { label: "Home", href: "/", icon: Home },
                  { label: "About", href: "/about", icon: User },
                  { label: "Work", href: "/work", icon: Briefcase },
                  { label: "Hire Me", href: "/hireme", icon: Mail },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-label={item.label}
                      className="flex items-center gap-2 justify-end"
                    >
                      <span className="px-2 py-0.5 rounded-md bg-neutral-900/90 dark:bg-white/90 text-white dark:text-black text-[11px] font-CodeFont border border-white/10 dark:border-black/10 shadow">
                        {item.label}
                      </span>
                      <div className="h-10 w-10 flex items-center justify-center rounded-full bg-neutral-900 dark:bg-gray-200 border border-white/10 dark:border-black/10 shadow-lg">
                        <Icon
                          className={`h-5 w-5 ${
                            active
                              ? "text-purple-400 dark:text-purple-600"
                              : "text-neutral-300 dark:text-neutral-700"
                          }`}
                        />
                      </div>
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setSheetOpen(true);
                  }}
                  aria-label="Contact Me"
                  className="flex items-center gap-2 justify-end cursor-pointer"
                >
                  <span className="px-2 py-0.5 rounded-md bg-neutral-900/90 dark:bg-white/90 text-white dark:text-black text-[11px] font-CodeFont border border-white/10 dark:border-black/10 shadow">
                    Contact Me
                  </span>
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-neutral-900 dark:bg-gray-200 border border-white/10 dark:border-black/10 shadow-lg">
                    <MessageSquare className="h-5 w-5 text-neutral-300 dark:text-neutral-700" />
                  </div>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-800 dark:bg-gray-50 shadow-lg border border-white/10 dark:border-black/10 cursor-pointer"
          >
            <PanelBottomClose className="h-5 w-5 text-neutral-400 dark:text-neutral-600" />
          </button>
        </div>
      </div>

      <GetInTouchSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </>
  );
}
