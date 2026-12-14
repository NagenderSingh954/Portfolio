import { Link } from "react-router-dom";
import { BookOpen, Heart, Wrench } from "lucide-react";
import { FaGoogleDrive, FaSpotify, FaWhatsapp } from "react-icons/fa";
import { SiGoogledocs, SiMessenger, SiNotion, SiZapier } from "react-icons/si";
import { AuroraText } from "../common/AuroraText";
import { TypingText } from "../common/TypingText";

export function CreativeSpaceSection() {
  return (
    <div className="relative w-full flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] dark:bg-white transition-colors duration-300">
      <div className="relative w-full flex flex-col justify-center items-center pb-20 mb-8 px-4">
        <p className="mx-auto mt-2 max-w-2xl text-base md:text-lg text-center text-neutral-400 dark:text-neutral-700 whitespace-pre-line">
          <TypingText className="font-CodeFont" text="THE CREATIVE SPACE" />
        </p>
        <h2
          style={{ fontSize: "clamp(2.2rem, 6vw, 3.5rem)" }}
          className="font-Eb_Garamond tracking-tight text-white dark:text-black flex flex-col md:flex-row md:gap-3 text-center items-center justify-center"
        >
          <span>Dive in, experience more,</span>
          <AuroraText className="font-Eb_Garamond italic">Leave a Note</AuroraText>
        </h2>
      </div>

      <div className="w-full max-w-7xl mx-auto px-5 pb-16 grid grid-cols-1 gap-3 md:grid-cols-12">
        {/* Card 1: Guestbook */}
        <Link
          to="/guestbook"
          className="group relative flex flex-col justify-between rounded-lg h-full bg-[#141414] dark:bg-white border border-neutral-800/30 dark:border-black/10 backdrop-blur-sm shadow-lg transition-transform duration-500 ease-out hover:-translate-y-1 col-span-12 min-h-[300px] md:col-span-6 lg:col-span-4 overflow-hidden"
        >
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_35%,rgba(0,90,255,0.55),rgba(10,30,120,0.10))] blur-3xl opacity-40" />
            <div className="relative h-[400px] md:h-[450px] w-full flex items-center justify-center overflow-visible perspective-[1000px]">
              <div className="relative h-[220px] w-[200px] flex items-center justify-center transition-transform duration-300 ease-out scale-[1.5] sm:scale-[1.6] md:scale-[1.7]">
                {/* Back card */}
                <div className="absolute left-2 top-4 h-[180px] w-[140px] rounded-2xl bg-zinc-800 border border-zinc-700/50 shadow-xl backdrop-blur-sm z-0 overflow-hidden transition-all duration-500 ease-out origin-bottom-left -rotate-6 group-hover:-rotate-12 group-hover:-translate-x-4 group-hover:scale-95">
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="p-4 flex flex-col gap-4 opacity-20">
                    <div className="flex gap-2">
                      <div className="h-6 w-6 rounded-full bg-white" />
                      <div className="flex flex-col gap-1">
                        <div className="h-2 w-12 rounded-full bg-white" />
                        <div className="h-2 w-16 rounded-full bg-white/50" />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Front gradient card */}
                <div className="absolute right-2 top-0 h-[190px] w-[150px] rounded-2xl z-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 border border-white/20 shadow-[0_10px_30px_-10px_rgba(124,58,237,0.5)] transition-all duration-500 ease-out origin-center rotate-3 group-hover:rotate-[8deg] group-hover:-translate-y-4 group-hover:shadow-[0_30px_60px_-12px_rgba(124,58,237,0.8)]">
                  <div className="h-full w-full p-1.5">
                    <div className="relative h-full w-full flex flex-col overflow-hidden rounded-xl bg-black/20 backdrop-blur-md p-3">
                      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                        <span className="text-[10px] font-Eb_Garamond text-white uppercase tracking-wide">
                          Guestbook
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="text-[8px] text-white/70">124</span>
                          <Heart className="w-2.5 h-2.5 text-pink-500 fill-pink-500" />
                        </div>
                      </div>
                      <div className="mb-2 flex gap-2">
                        <div className="h-5 w-5 shrink-0 rounded-full border border-white/20 bg-gradient-to-tr from-yellow-200 to-orange-300" />
                        <div className="flex flex-col gap-0.5 w-full">
                          <div className="h-1.5 rounded-full bg-white/40 w-8" />
                          <div className="p-1 rounded-md bg-white/10 border border-white/5">
                            <div className="h-1 rounded-full bg-white/60 mb-0.5 w-full" />
                            <div className="h-1 rounded-full bg-white/40 w-2/3" />
                          </div>
                        </div>
                      </div>
                      <div className="mb-2 flex gap-2">
                        <div className="h-5 w-5 shrink-0 rounded-full border border-white/20 bg-gradient-to-tr from-cyan-200 to-blue-300" />
                        <div className="flex flex-col gap-0.5 w-full">
                          <div className="h-1.5 rounded-full bg-white/40 w-6" />
                          <div className="p-1 rounded-md bg-white/10 border border-white/5">
                            <div className="h-1 rounded-full bg-white/60 mb-0.5 w-11/12" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none bg-linear-to-t from-[#0A0A0A] via-black/20 to-transparent dark:from-white dark:via-white/20" />
          <div className="relative z-20 p-6 flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between">
              <div className="relative top-4 flex items-center justify-center h-12 w-12 rounded-xl overflow-hidden bg-white/10 dark:bg-black/5 backdrop-blur-xl border border-white/20 dark:border-black/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1">
                <BookOpen className="w-5 h-5 text-white dark:text-black" />
              </div>
            </div>
            <div className="mt-auto transition-all duration-500 group-hover:translate-x-1">
              <p className="max-w-xs text-sm font-CodeFont text-neutral-400 dark:text-neutral-700 line-clamp-2 leading-relaxed">
                Your words will make this place brighter
              </p>
              <h3 className="font-alata text-lg font-semibold text-white dark:text-black tracking-wide">
                Guestbook
              </h3>
            </div>
          </div>
        </Link>

        {/* Card 2: Tuning in (Spotify Pulse) */}
        <div className="relative w-full col-span-12 h-[300px] md:col-span-6 lg:col-span-4 flex flex-col items-center justify-center overflow-hidden rounded-lg bg-black/40 dark:bg-white/30 backdrop-blur-xl border border-neutral-800/30 dark:border-black/10 shadow-[0_0_0_1px_rgba(0,0,0,.08),0_8px_20px_rgba(0,0,0,.15)]">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#1ED760]/10 rounded-full blur-[3rem] animate-pulse"
            style={{ animationDuration: "3s" }}
          />
          <div className="relative z-10 flex flex-col items-center gap-6 w-full px-8">
            <div className="relative flex items-center justify-center">
              <div
                className="absolute w-20 h-20 rounded-full border border-[#1ED760]/40 animate-ping"
                style={{ animationDuration: "2s" }}
              />
              <div
                className="absolute w-24 h-24 rounded-full border border-[#1ED760]/20 animate-ping"
                style={{ animationDuration: "2.5s", animationDelay: "0.5s" }}
              />
              <div className="w-14 h-14 rounded-full bg-black/40 dark:bg-white/60 flex items-center justify-center shadow-xl border border-white/10 dark:border-black/5 backdrop-blur-md relative z-10 transition-transform duration-500 hover:scale-110">
                <FaSpotify className="size-6 text-[#1ED760]" />
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 w-full animate-pulse mt-2">
              <div className="h-2 w-28 bg-white/20 dark:bg-black/15 rounded-full" />
              <div className="h-2 w-16 bg-white/10 dark:bg-black/10 rounded-full" />
              <p className="mt-2 text-[10px] font-CodeFont text-white/40 dark:text-black/40 tracking-widest uppercase">
                Tuning in...
              </p>
            </div>
          </div>
        </div>

        {/* Card 3: Workspace */}
        <Link
          to="/uses"
          className="group relative flex flex-col justify-between overflow-hidden rounded-lg h-full bg-[#141414] dark:bg-white border border-neutral-800/30 dark:border-black/10 backdrop-blur-sm shadow-lg transition-transform duration-500 ease-out hover:-translate-y-1 col-span-12 min-h-[300px] md:col-span-6 lg:col-span-4"
        >
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_35%,rgba(75,0,125,0.55),rgba(42,0,71,0.10))] blur-3xl opacity-60" />
            <div className="relative top-2 h-full w-full">
              <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden p-10">
                {/* Connecting SVG lines visible on hover */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-20 group-hover:opacity-90 transition-opacity duration-500"
                  viewBox="0 0 400 300"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="ws-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ffaa40" stopOpacity="0.2" />
                      <stop offset="50%" stopColor="#ffaa40" />
                      <stop offset="100%" stopColor="#9c40ff" />
                    </linearGradient>
                  </defs>
                  <path d="M 64 58 Q 140 90 200 140" stroke="url(#ws-beam)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 336 58 Q 260 90 200 140" stroke="url(#ws-beam)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 64 140 L 200 140" stroke="url(#ws-beam)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 336 140 L 200 140" stroke="url(#ws-beam)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 64 222 Q 140 190 200 140" stroke="url(#ws-beam)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 336 222 Q 260 190 200 140" stroke="url(#ws-beam)" strokeWidth="2" strokeLinecap="round" />
                </svg>

                <div className="flex size-full max-h-[200px] max-w-lg flex-col items-stretch justify-between gap-10 relative z-10">
                  <div className="flex flex-row items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-full border-2 bg-white p-2.5 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]">
                      <FaGoogleDrive className="size-6 text-[#00AC47]" />
                    </div>
                    <div className="flex size-12 items-center justify-center rounded-full border-2 bg-white p-2.5 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]">
                      <SiGoogledocs className="size-6 text-[#4285F4]" />
                    </div>
                  </div>
                  <div className="flex flex-row items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-full border-2 bg-white p-2.5 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]">
                      <SiNotion className="size-6 text-black" />
                    </div>
                    <div className="flex items-center justify-center rounded-full border-2 bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)] size-16">
                      <svg width="100" height="100" viewBox="0 0 24 24" className="size-8 text-black" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
                      </svg>
                    </div>
                    <div className="flex size-12 items-center justify-center rounded-full border-2 bg-white p-2.5 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]">
                      <SiZapier className="size-6 text-[#FF4F00]" />
                    </div>
                  </div>
                  <div className="flex flex-row items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-full border-2 bg-white p-2.5 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]">
                      <FaWhatsapp className="size-6 text-[#25D366]" />
                    </div>
                    <div className="flex size-12 items-center justify-center rounded-full border-2 bg-white p-2.5 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]">
                      <SiMessenger className="size-6 text-[#0084FF]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none bg-linear-to-t from-[#0A0A0A] via-black/20 to-transparent dark:from-white dark:via-white/20" />
          <div className="relative z-20 p-6 flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between">
              <div className="relative top-4 flex items-center justify-center h-12 w-12 rounded-xl overflow-hidden bg-white/10 dark:bg-black/5 backdrop-blur-xl border border-white/20 dark:border-black/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1">
                <Wrench className="w-5 h-5 text-white dark:text-black" />
              </div>
            </div>
            <div className="mt-auto transition-all duration-500 group-hover:translate-x-1">
              <p className="max-w-xs text-sm font-CodeFont text-neutral-400 dark:text-neutral-700 line-clamp-2 leading-relaxed">
                Explore the tools that shape my workflow
              </p>
              <h3 className="font-alata text-lg font-semibold text-white dark:text-black tracking-wide">
                Workspace
              </h3>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
