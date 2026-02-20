"use client";

import { Check, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { pricingPlans } from "@/lib/mock-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function Pricing() {
  const handleBookNow = () => {
    window.open(
      getWhatsAppLink(
        "9911320011",
        "Hi, I would like to book a room"
      ),
      "_blank"
    );
  };

  return (
    <section
      id="pricing"
      className="py-20 bg-gradient-to-b from-white to-amber-50/30"
    >
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Affordable Pricing Plans
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-8" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            All-inclusive packages with no hidden charges
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricingPlans?.map((plan) => {
            const isPremium = plan?.premium;
            const isPopular = plan?.popular && !isPremium;

            return (
              <Card
                key={plan.id}
                className={`relative border-2 transition-all transform hover:-translate-y-2 hover:shadow-2xl ${
                  isPremium
                    ? "border-amber-400 hover:border-amber-600 bg-gradient-to-br from-amber-50 to-white"
                    : "border-amber-200 hover:border-amber-400"
                }`}
              >
                <CardContent className="p-8">
                  {/* Badge */}
                  {isPremium && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-600 to-orange-600 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold flex items-center gap-1">
                      <Star className="w-4 h-4 fill-white" />
                      Premium
                    </div>
                  )}

                  {isPopular && (
                    <div className="absolute top-0 right-0 bg-amber-600 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
                      Popular
                    </div>
                  )}

                  {/* Plan Info */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>

                  <p className="text-gray-600 mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-gray-900">
                        {plan.currency}
                        {plan.price.toLocaleString()}
                      </span>
                      <span className="text-gray-600">
                        /{plan.period}
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features?.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3"
                      >
                        <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span
                          className={`text-gray-700 ${
                            feature.includes("Private room") ||
                            feature.includes("More personal")
                              ? "font-semibold"
                              : ""
                          }`}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  <Button
                    onClick={handleBookNow}
                    className={`w-full text-white py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all ${
                      isPremium
                        ? "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
                        : "bg-amber-600 hover:bg-amber-700"
                    }`}
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Info */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg mb-4">
            All prices include electricity, water, and maintenance charges
          </p>
          <p className="text-amber-700 font-semibold">
            No hidden charges • Flexible payment options available
          </p>
        </div>
      </div>
    </section>
  );
}
