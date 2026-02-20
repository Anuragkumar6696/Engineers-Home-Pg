/* -------------------------------------------------------------------------- */
/*                         Global TypeScript Definitions                      */
/* -------------------------------------------------------------------------- */

/* -------------------------------- Reviews --------------------------------- */

export interface Review {
  id: number;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5; // restrict to valid rating values
  text: string;
  date: string;
}

/* -------------------------------- Gallery --------------------------------- */

export interface GalleryImage {
  id: number;
  url: string;
  alt: string;
  category: string;
}

/* ----------------------------- Contact & Inquiry -------------------------- */

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export interface Inquiry extends ContactFormData {
  id: number;
  timestamp: string; // ISO string
}

/* ------------------------------- API Response ------------------------------ */

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

/* -------------------------------- Amenities ------------------------------- */

export interface AmenityCard {
  icon: string; // icon name reference
  title: string;
  description: string;
}

/* --------------------------------- Pricing -------------------------------- */

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  period: string;
  features: string[];
  popular?: boolean;
  premium?: boolean;
}
