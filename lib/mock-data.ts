import {
  ContactFormData,
  Inquiry,
  ApiResponse,
  Review,
  GalleryImage,
  PricingPlan,
} from "@/types";

/* -------------------------------------------------------------------------- */
/*                                  REVIEWS                                   */
/* -------------------------------------------------------------------------- */

export const reviews: Review[] = [
  {
    id: 1,
    name: "Khush Sharma",
    rating: 5,
    text: "Owner is good, Food is good. Everything is served on time and the atmosphere is very homely.",
    date: "2 months ago",
  },
  {
    id: 2,
    name: "Rahul Kumar",
    rating: 5,
    text: "Everything is served on time and tastes fresh. The rooms are clean and well-maintained. Highly recommend!",
    date: "3 months ago",
  },
  {
    id: 3,
    name: "Ritesh Bhaskar",
    rating: 5,
    text: "The place truly feels like a second home. Great food, helpful management, and peaceful environment for studies.",
    date: "4 months ago",
  },
  {
    id: 4,
    name: "Priya Singh",
    rating: 5,
    text: "Best PG in Rohini area! Clean rooms, delicious food, and the location is perfect for college students.",
    date: "1 month ago",
  },
  {
    id: 5,
    name: "Amit Verma",
    rating: 4,
    text: "Very comfortable stay with all necessary amenities. WiFi is fast and gym facility is a bonus.",
    date: "5 months ago",
  },
  {
    id: 6,
    name: "Neha Gupta",
    rating: 5,
    text: "Staying here since last year. The family-like environment makes it feel like home. Aunty cooks amazing food!",
    date: "2 weeks ago",
  },
];

/* -------------------------------------------------------------------------- */
/*                                GALLERY DATA                                */
/* -------------------------------------------------------------------------- */

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    url: "https://images.pexels.com/photos/4907208/pexels-photo-4907208.jpeg",
    alt: "Clean and comfortable hostel room",
    category: "Rooms",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe",
    alt: "Delicious home-cooked food",
    category: "Food",
  },
  {
    id: 3,
    url: "https://images.pexels.com/photos/1370296/pexels-photo-1370296.jpeg",
    alt: "Peaceful study area",
    category: "Study Area",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92",
    alt: "Comfortable common area",
    category: "Common Area",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    alt: "Well-equipped gym facility",
    category: "Gym",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1625398407796-82650a8c135f",
    alt: "Traditional home-style meals",
    category: "Food",
  },
];

/* -------------------------------------------------------------------------- */
/*                                PRICING DATA                                */
/* -------------------------------------------------------------------------- */

export const pricingPlans: PricingPlan[] = [
  {
    id: "double",
    name: "Double Sharing",
    description: "Perfect for students looking for company",
    price: 8500,
    currency: "₹",
    period: "month",
    popular: true,
    features: [
      "Shared room with one roommate",
      "4 meals daily (breakfast, lunch, snacks, dinner)",
      "Sunday special non-veg meals",
      "Free high-speed WiFi",
      "TV with Netflix & Hotstar",
      "Gym access",
      "Daily housekeeping",
      "24/7 access",
    ],
  },
  {
    id: "single",
    name: "Single Private Room",
    description: "Maximum privacy and comfort",
    price: 10000,
    currency: "₹",
    period: "month",
    premium: true,
    features: [
      "Private room with attached bathroom",
      "4 meals daily (breakfast, lunch, snacks, dinner)",
      "Sunday special non-veg meals",
      "Free high-speed WiFi",
      "TV with Netflix & Hotstar",
      "Gym access",
      "Daily housekeeping",
      "24/7 access",
      "More personal space & storage",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                                MOCK API LOGIC                              */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = "inquiries";

function safeParse<T>(value: string | null): T {
  try {
    return value ? JSON.parse(value) : ([] as unknown as T);
  } catch {
    return [] as unknown as T;
  }
}

export const mockApi = {
  // Submit inquiry
  submitInquiry: async (
    formData: ContactFormData
  ): Promise<ApiResponse<Inquiry>> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (typeof window === "undefined") {
      return {
        success: false,
        message: "Cannot submit inquiry on server",
      };
    }

    const stored = safeParse<Inquiry[]>(
      localStorage.getItem(STORAGE_KEY)
    );

    const newInquiry: Inquiry = {
      id: Date.now(),
      ...formData,
      timestamp: new Date().toISOString(),
    };

    const updated = [...stored, newInquiry];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    return {
      success: true,
      message: "Inquiry submitted successfully",
      data: newInquiry,
    };
  },

  // Get inquiries
  getInquiries: (): Inquiry[] => {
    if (typeof window === "undefined") return [];
    return safeParse<Inquiry[]>(
      localStorage.getItem(STORAGE_KEY)
    );
  },
};
