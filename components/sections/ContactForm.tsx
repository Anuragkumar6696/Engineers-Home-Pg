"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { Send, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { mockApi } from "@/lib/mock-data";
import type { ContactFormData } from "@/types";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await mockApi.submitInquiry(formData);

      if (response.success) {
        toast.success("Thank you! We will contact you soon.");

        setFormData({
          name: "",
          phone: "",
          email: "",
          message: "",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try calling us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact-section"
      className="py-20 bg-gradient-to-b from-white to-amber-50/30"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get In Touch
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-8" />

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions? Fill out the form below and we’ll get back to you
            shortly.
          </p>
        </div>

        {/* Form Card */}
        <Card className="max-w-2xl mx-auto border-0 shadow-2xl">
          <CardContent className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>

                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="h-12 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Phone Number <span className="text-red-500">*</span>
                </label>

                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="h-12 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="h-12 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Message
                </label>

                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  rows={5}
                  className="border-gray-300 focus:border-amber-500 focus:ring-amber-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white h-12 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Inquiry
                  </>
                )}
              </Button>

              <p className="text-center text-sm text-gray-500 mt-4">
                Or call us directly at{" "}
                <a
                  href="tel:9911320011"
                  className="text-amber-600 hover:text-amber-700 font-semibold"
                >
                  +91 9911320011
                </a>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* CTA Banner */}
      <div className="container mx-auto px-4 mt-20">
        <div className="py-20 px-4 bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Book Your Comfortable Stay Today
          </h2>

          <p className="text-xl text-amber-50 mb-8 max-w-2xl mx-auto">
            Join hundreds of students who call Engineer’s Home PG their second
            home.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => (window.location.href = "tel:9911320011")}
              className="bg-white text-amber-600 hover:bg-gray-100 text-lg px-8 py-6 rounded-xl shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Call: 9911320011
            </Button>

            <Button
              onClick={() =>
                window.open(
                  "https://wa.me/919911320011?text=Hi, I would like to know more about Engineer's Home PG",
                  "_blank"
                )
              }
              className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6 rounded-xl shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              WhatsApp Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
