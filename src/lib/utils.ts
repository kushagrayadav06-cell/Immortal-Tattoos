import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimeRemaining(closeHour: number, closeMinute: number): string {
  const hour12 = closeHour > 12 ? closeHour - 12 : closeHour === 0 ? 12 : closeHour;
  const suffix = closeHour >= 12 ? "PM" : "AM";
  const mins = closeMinute > 0 ? `:${String(closeMinute).padStart(2, "0")}` : "";
  return `${hour12}${mins} ${suffix}`;
}
