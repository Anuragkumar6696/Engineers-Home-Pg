import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind + conditional classes safely
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}

/**
 * Format Indian phone number for display
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  return `+91 ${cleaned.slice(-10)}`;
}

/**
 * Generate WhatsApp link
 * Accepts phone with or without country code
 */
export function getWhatsAppLink(
  phone: string,
  message?: string
): string {
  const baseUrl = "https://wa.me/";

  // Remove non-digits
  let cleaned = phone.replace(/\D/g, "");

  // Ensure only last 10 digits used (India mobile number)
  cleaned = cleaned.slice(-10);

  const encodedMessage = message
    ? `?text=${encodeURIComponent(message)}`
    : "";

  return `${baseUrl}91${cleaned}${encodedMessage}`;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Smooth scroll to element (Client-side only)
 */
export function scrollToElement(elementId: string): void {
  if (typeof window === "undefined") return;

  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}
