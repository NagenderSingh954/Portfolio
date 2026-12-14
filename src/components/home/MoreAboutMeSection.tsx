import { ABOUT_INFO, SOCIALS } from "../../data/siteData";
import { AuroraText } from "../common/AuroraText";
import { DownloadResumeBtn } from "../common/DownloadResumeBtn";
import { SocialIcon } from "../common/SocialIcon";

export function MoreAboutMeSection() {
  return (
    <section className="font-alata text-gray-300 py-32 flex items-center justify-center">
      <div className="max-w-6xl w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center px-6 lg:px-0">
        <div className="flex flex-col text-center lg:text-left">
          <p className="font-CodeFont text-neutral-400 dark:text-neutral-700 mb-3 tracking-widest text-[14px]">
            {ABOUT_INFO.label}
          </p>
          <h2
            style={{
              fontSize: "clamp(2.2rem, 6vw, 3.5rem)",
              textShadow: "rgba(255, 255, 255, 0.05) 0px 4px 8px, rgba(255, 255, 255, 0.25) 0px 8px 30px",
            }}
            className="font-Eb_Garamond text-white dark:text-black leading-tight text-[36px] sm:text-[42px] lg:text-[56px]"
          >
            {ABOUT_INFO.heading} <br />
            <AuroraText className="italic text-[38px] sm:text-[44px] lg:text-[60px]">
              {ABOUT_INFO.highlight}
            </AuroraText>
          </h2>

          <div className="mt-5 text-neutral-400 dark:text-neutral-700 space-y-3 font-CodeFont text-[14px] leading-[1.7] max-w-[450px] mx-auto lg:mx-0">
            {ABOUT_INFO.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap justify-center items-center lg:justify-start gap-3 sm:gap-3">
            {SOCIALS.map((s) => (
              <SocialIcon key={s.name} iconName={s.icon} url={s.url} name={s.name} />
            ))}
            <DownloadResumeBtn />
          </div>
        </div>

        <div className="flex justify-center lg:justify-center">
          <div className="relative w-full max-w-[320px] h-[320px] sm:max-w-[350px] sm:h-[350px] md:max-w-[330px] md:h-[400px] rounded-xl shadow-2xl transition-all duration-500 overflow-hidden mx-auto border border-white/10 dark:border-black/10">
            <img
              src="/images/blackhoodie.png"
              alt="Dhiraj Bhawsar"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className="w-full h-full object-cover select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
