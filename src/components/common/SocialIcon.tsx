import React from "react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { SiPeerlist } from "react-icons/si";
import { IoLogoInstagram } from "react-icons/io";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  FiGithub,
  FiLinkedin,
  SiPeerlist,
  IoLogoInstagram,
};

export function SocialIcon({
  iconName,
  url,
  name,
}: {
  iconName: string;
  url: string;
  name: string;
}) {
  const Icon = ICON_MAP[iconName];
  if (!Icon) return null;

  return (
    <div className="relative group">
      <a
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit my ${name} profile`}
        href={url}
      >
        <Icon className="w-5 h-5 text-neutral-300 dark:text-neutral-700 transition-all group-hover:scale-110" />
      </a>
      <span className="absolute font-CodeFont bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-white dark:bg-black dark:text-white text-black text-xs px-2 py-1 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-out pointer-events-none">
        {name}
      </span>
    </div>
  );
}
