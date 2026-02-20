import {
  CheckCircle,
  Utensils,
  BookOpen,
  Clock,
  Shield,
  Users,
  Wifi,
  Tv,
  Dumbbell,
  Sparkles,
  LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type Amenity = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const amenities: Amenity[] = [
  {
    icon: CheckCircle,
    title: "Clean & Spacious Rooms",
    description: "Well-maintained rooms with daily housekeeping service",
  },
  {
    icon: Utensils,
    title: "4 Meals Daily",
    description: "Fresh home-cooked food with Sunday special non-veg",
  },
  {
    icon: BookOpen,
    title: "Peaceful Study Environment",
    description: "Quiet atmosphere perfect for focused learning",
  },
  {
    icon: Clock,
    title: "Open 24 Hours",
    description: "Access anytime with flexible entry and exit",
  },
  {
    icon: Shield,
    title: "Safety & Security",
    description: "Basic medical assistance and secure environment",
  },
  {
    icon: Users,
    title: "Family-Like Atmosphere",
    description: "Caring management treating residents like family",
  },
  {
    icon: Wifi,
    title: "Free Fast WiFi",
    description: "High-speed internet for studies and entertainment",
  },
  {
    icon: Tv,
    title: "Entertainment",
    description: "TV with Netflix & Hotstar subscriptions included",
  },
  {
    icon: Dumbbell,
    title: "Gym Facility",
    description: "Stay fit with our well-equipped gym",
  },
  {
    icon: Sparkles,
    title: "Best Hygiene",
    description: "Daily cleaning service maintaining top cleanliness",
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose Engineer&apos;s Home PG?
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-8" />

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide everything you need for comfortable living and focused
            studies.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {amenities.map((amenity) => {
            const Icon = amenity.icon;

            return (
              <Card
                key={amenity.title}
                className="border border-amber-100 hover:border-amber-300 hover:shadow-xl transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-600 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-amber-600 group-hover:text-white transition-colors duration-300" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {amenity.title}
                  </h3>

                  <p className="text-gray-600">
                    {amenity.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
