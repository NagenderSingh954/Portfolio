import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaDesktop, FaMobileAlt } from "react-icons/fa";
import { AuroraText } from "../common/AuroraText";
import { TypingText } from "../common/TypingText";

function IphoneFrame({
  videoSrc,
  className = "",
  style,
}: {
  videoSrc?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const hasMedia = !!videoSrc;
  return (
    <div
      className={`relative inline-block w-full align-middle leading-none ${className}`}
      style={{ aspectRatio: "433/882", ...style }}
    >
      {hasMedia && (
        <div
          className="pointer-events-none absolute z-0 overflow-hidden"
          style={{
            left: "4.907621247113164%",
            top: "2.1825396825396823%",
            width: "89.95381062355659%",
            height: "95.63492063492063%",
            borderRadius: "14.313222079589217% / 6.609365737996444%",
          }}
        >
          <video
            className="block size-full object-cover"
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        </div>
      )}
      <svg
        viewBox="0 0 433 882"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 size-full"
        style={{ transform: "translateZ(0)" }}
      >
        <g mask={hasMedia ? "url(#screenPunch)" : undefined}>
          <path
            d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
            className="fill-[#252525] dark:fill-[#404040]"
          />
          <path
            d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z"
            className="fill-[#252525] dark:fill-[#404040]"
          />
          <path
            d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z"
            className="fill-[#252525] dark:fill-[#404040]"
          />
          <path
            d="M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z"
            className="fill-[#252525] dark:fill-[#404040]"
          />
          <path
            d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z"
            className="fill-[#252525] dark:fill-[#404040]"
          />
          <path
            d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
            className="fill-[#252525] dark:fill-[#262626]"
          />
        </g>
        <path
          opacity="0.5"
          d="M174 5H258V5.5C258 6.60457 257.105 7.5 256 7.5H176C174.895 7.5 174 6.60457 174 5.5V5Z"
          className="fill-[#252525] dark:fill-[#404040]"
        />
        <path
          d="M21.25 75C21.25 44.2101 46.2101 19.25 77 19.25H355C385.79 19.25 410.75 44.2101 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.2101 862.75 21.25 837.79 21.25 807V75Z"
          className="fill-[#252525] stroke-[#252525] stroke-[0.5] dark:fill-[#404040] dark:stroke-[#404040]"
          mask={hasMedia ? "url(#screenPunch)" : undefined}
        />
        <path
          d="M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z"
          className="fill-[#252525] dark:fill-[#262626]"
        />
        <defs>
          <mask id="screenPunch" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="433" height="882" fill="white" />
            <rect x="21.25" y="19.25" width="389.5" height="843.5" rx="55.75" ry="55.75" fill="black" />
          </mask>
        </defs>
      </svg>
    </div>
  );
}

function SafariFrame({
  videoSrc,
  url = "dhirajbhawsar.in",
  className = "",
  style,
}: {
  videoSrc?: string;
  url?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const hasVideo = !!videoSrc;
  return (
    <div
      className={`relative inline-block w-full align-middle leading-none ${className}`}
      style={{ aspectRatio: "1203/753", ...style }}
    >
      {hasVideo && (
        <div
          className="pointer-events-none absolute z-0 overflow-hidden"
          style={{
            left: "0.0831255195344971%",
            top: "6.905710491367861%",
            width: "99.75062344139651%",
            height: "92.96148738379813%",
          }}
        >
          <video
            className="block size-full object-cover"
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        </div>
      )}
      <svg
        viewBox="0 0 1203 753"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 z-10 size-full"
        style={{ transform: "translateZ(0)" }}
      >
        <defs>
          <mask id="safariPunch" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1203" height="753" fill="white" />
            <path d="M1 52H1201V741C1201 747.075 1196.08 752 1190 752H12C5.92486 752 1 747.075 1 741V52Z" fill="black" />
          </mask>
          <clipPath id="safariPath0">
            <rect width="1203" height="753" fill="white" />
          </clipPath>
        </defs>
        <g clipPath="url(#safariPath0)" mask={hasVideo ? "url(#safariPunch)" : undefined}>
          <path
            d="M0 52H1202V741C1202 747.627 1196.63 753 1190 753H12C5.37258 753 0 747.627 0 741V52Z"
            className="fill-[#E5E5E5] dark:fill-[#404040]"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 12C0 5.37258 5.37258 0 12 0H1190C1196.63 0 1202 5.37258 1202 12V52H0L0 12Z"
            className="fill-[#E5E5E5] dark:fill-[#404040]"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1.06738 12C1.06738 5.92487 5.99225 1 12.0674 1H1189.93C1196.01 1 1200.93 5.92487 1200.93 12V51H1.06738V12Z"
            className="fill-white dark:fill-[#262626]"
          />
          <circle cx="27" cy="25" r="6" className="fill-[#E5E5E5] dark:fill-[#404040]" />
          <circle cx="47" cy="25" r="6" className="fill-[#E5E5E5] dark:fill-[#404040]" />
          <circle cx="67" cy="25" r="6" className="fill-[#E5E5E5] dark:fill-[#404040]" />
          <path
            d="M286 17C286 13.6863 288.686 11 292 11H946C949.314 11 952 13.6863 952 17V35C952 38.3137 949.314 41 946 41H292C288.686 41 286 38.3137 286 35V17Z"
            className="fill-[#E5E5E5] dark:fill-[#404040]"
          />
          <g className="mix-blend-luminosity">
            <path
              d="M566.269 32.0852H572.426C573.277 32.0852 573.696 31.6663 573.696 30.7395V25.9851C573.696 25.1472 573.353 24.7219 572.642 24.6521V23.0842C572.642 20.6721 571.036 19.5105 569.348 19.5105C567.659 19.5105 566.053 20.6721 566.053 23.0842V24.6711C565.393 24.7727 565 25.1917 565 25.9851V30.7395C565 31.6663 565.418 32.0852 566.269 32.0852ZM567.272 22.97C567.272 21.491 568.211 20.6785 569.348 20.6785C570.478 20.6785 571.423 21.491 571.423 22.97V24.6394L567.272 24.6458V22.97Z"
              fill="#A3A3A3"
            />
          </g>
          <g className="mix-blend-luminosity">
            <text x="580" y="30" fill="#A3A3A3" fontSize="12" fontFamily="Arial, sans-serif">
              {url}
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}

export function ResponsiveShowcaseSection() {
  const [device, setDevice] = useState<"mobile" | "desktop">("mobile");

  return (
    <section className="min-h-screen bg-[#0A0A0A] dark:bg-white w-full flex flex-col justify-center px-4 py-5 sm:px-6 lg:px-12">
      <div className="w-full max-w-5xl mx-auto text-center mb-10">
        <h2
          className="font-Eb_Garamond text-white dark:text-black leading-tight max-w-full mx-auto"
          style={{
            fontSize: "clamp(2.2rem, 6vw, 3.5rem)",
            textShadow: "rgba(255, 255, 255, 0.05) 0px 4px 8px, rgba(255, 255, 255, 0.25) 0px 8px 30px",
          }}
        >
          Seamlessly Responsive,
          <br />
          <AuroraText className="italic">Beautifully Presented.</AuroraText>
        </h2>

        <p
          className="mt-4 font-CodeFont text-neutral-400 dark:text-neutral-700 mx-auto"
          style={{
            fontSize: "clamp(0.875rem, 2.5vw, 1.25rem)",
            lineHeight: 1.6,
            maxWidth: "36rem",
            whiteSpace: "pre-wrap",
            overflow: "hidden",
          }}
        >
          <TypingText text="I build experiences that adapt perfectly to any screen. Toggle between desktop and mobile previews to see it in action." />
        </p>

        <div className="mt-6 flex justify-center gap-3 sm:gap-4 flex-wrap">
          <button
            type="button"
            onClick={() => setDevice("mobile")}
            className={`px-4 py-2 sm:px-5 sm:py-3 rounded-full font-medium text-white dark:text-black transition-all duration-300 backdrop-blur-md border text-sm sm:text-base cursor-pointer ${
              device === "mobile"
                ? "bg-white/20 dark:bg-black/20 border-white/30 shadow-lg"
                : "bg-transparent border-white/20 dark:border-black/20 hover:bg-white/10 dark:hover:bg-black/10"
            }`}
          >
            <FaMobileAlt className="inline mr-2 text-lg" />
            Mobile
          </button>

          <button
            type="button"
            onClick={() => setDevice("desktop")}
            className={`px-4 py-2 sm:px-5 sm:py-3 rounded-full font-medium text-white dark:text-black transition-all duration-300 backdrop-blur-md border text-sm sm:text-base cursor-pointer ${
              device === "desktop"
                ? "bg-white/20 dark:bg-black/20 border-white/30 shadow-lg"
                : "bg-transparent border-white/20 dark:border-black/20 hover:bg-white/10 dark:hover:bg-black/10"
            }`}
          >
            <FaDesktop className="inline mr-2 text-lg" />
            Desktop
          </button>
        </div>
      </div>

      <div className="w-full flex justify-center items-center">
        <AnimatePresence mode="wait">
          {device === "mobile" ? (
            <motion.div
              key="mobile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-[200px] sm:w-[280px] md:w-[320px] lg:w-[360px] h-auto relative"
            >
              <IphoneFrame className="w-full h-full object-contain" videoSrc="/videos/Iphone14.mp4" />
            </motion.div>
          ) : (
            <motion.div
              key="desktop"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-[95%] sm:max-w-[600px] md:max-w-[750px] lg:max-w-[900px] xl:max-w-[1100px] rounded-xl overflow-hidden shadow-2xl"
            >
              <SafariFrame videoSrc="/videos/safari.mp4" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
