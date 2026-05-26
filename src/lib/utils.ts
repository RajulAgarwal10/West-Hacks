import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Convert \n escape sequences into real newlines for rendering.
 * The curriculum data uses \n as literal characters; this fixes display.
 */
export function fixNewlines(text: string): string {
  return text.replace(/\\n/g, "\n");
}
