import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function triggerToast(title: string, description?: string) {
  window.dispatchEvent(
    new CustomEvent("dynamic-island-toast", {
      detail: { title, description },
    })
  );
}
