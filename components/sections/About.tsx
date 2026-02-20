import { Users, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-white to-amber-50/30"
    >
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Welcome to Engineer&apos;s Home PG
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-8" />

          <p className="text-lg text-gray-700 leading-relaxed">
            Engineer&apos;s Home PG is more than just accommodation.
            Established in{" "}
            <span className="font-semibold text-amber-700">2011</span>, we
            offer clean rooms, a peaceful study environment, caring
            management, and delicious home-style meals.
            <br />
            <br />
            With a friendly and family-like atmosphere, students and working
            professionals feel safe and comfortable here. Located conveniently
            near{" "}
            <span className="font-semibold text-amber-700">
              MAIT College
            </span>{" "}
            and{" "}
            <span className="font-semibold text-amber-700">
              Maharaja Agrasen Institute of Technology
            </span>
            , we’ve proudly served the student community for over a decade.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Card 1 */}
          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Family Environment
              </h3>
              <p className="text-gray-600">
                A caring, supportive atmosphere that feels like home.
              </p>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Since 2011
              </h3>
              <p className="text-gray-600">
                Over 13+ years of trusted service and care.
              </p>
            </CardContent>
          </Card>

          {/* Card 3 */}
          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Prime Location
              </h3>
              <p className="text-gray-600">
                Located near MAIT & Maharaja Agrasen Institute.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
