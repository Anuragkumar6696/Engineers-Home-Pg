"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Location() {
  const handleDirections = () => {
    window.open(
      "https://www.google.com/maps/dir//28.7489,77.0789",
      "_blank"
    );
  };

  return (
    <section id="location" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Find Us Here
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-8" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Google Map */}
          <div className="h-96 lg:h-full rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.3234567890123!2d77.0789!3d28.7489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQ0JzU2LjAiTiA3N8KwMDQnNDQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Engineer's Home PG Location"
            />
          </div>

          {/* Contact Cards */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">
                      Address
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Mangal Bazaar Rd, near Old Shiv Mandir Urban Cafe,
                      <br />
                      Rohini Sector-22, Begampur, Sector 38, Begum Pur,
                      <br />
                      New Delhi, Delhi – 110099
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">
                      Phone & WhatsApp
                    </h3>
                    <a
                      href="tel:9911320011"
                      className="text-amber-600 hover:text-amber-700 font-semibold text-lg"
                    >
                      +91 9911320011
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">
                      Email
                    </h3>
                    <a
                      href="mailto:engineershomepg@gmail.com"
                      className="text-amber-600 hover:text-amber-700 font-semibold"
                    >
                      engineershomepg@gmail.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handleDirections}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg rounded-xl"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
