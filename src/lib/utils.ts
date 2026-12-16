import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date, locale = "en-US") {
  return Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function readingTime(html: string, locale = "zh") {
  const textOnly = html.replace(/<[^>]+>/g, " ");
  const cjkMatches = textOnly.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;
  const nonCjkText = textOnly
    .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, " ")
    .trim();
  const wordCount = nonCjkText ? nonCjkText.split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(cjkCount / 380 + wordCount / 200));
  return locale === "zh" ? `${minutes} 分钟阅读` : `${minutes} min read`;
}
