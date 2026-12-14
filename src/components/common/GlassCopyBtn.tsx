import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { triggerToast } from "../../lib/utils";

export function GlassCopyBtn({
  command,
  className = "",
}: {
  command: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // ignore clipboard fallback errors
    }
    setCopied(true);
    triggerToast("Copied", command);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={handleCopy}
      className={`relative w-full max-w-md ${className}`}
    >
      <div className="relative z-10 flex items-center justify-center gap-2 rounded-xl cursor-pointer select-none px-0 py-0 bg-transparent shadow-none">
        <div className="rounded-lg flex-shrink-0 p-0 bg-transparent" aria-label="Copy to clipboard">
          {copied ? (
            <Check className="h-5 w-5 text-green-400" />
          ) : (
            <Copy className="h-5 w-5" />
          )}
        </div>
        <h2 className="truncate bg-transparent">{command}</h2>
      </div>
    </div>
  );
}
