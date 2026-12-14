import { ExternalLink } from "lucide-react";
import { RESUME_URL } from "../../data/siteData";

export function DownloadResumeBtn({
  href = RESUME_URL,
  label = "Download CV",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md font-bold font-CodeFont transition bg-white text-black dark:bg-neutral-900 dark:text-white px-3 py-1.5 text-xs hover:opacity-90"
      href={href}
    >
      <ExternalLink size={14} />
      {label}
    </a>
  );
}
