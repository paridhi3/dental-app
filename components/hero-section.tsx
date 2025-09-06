import { Button } from "@/components/ui/button"
import { Phone, MapPin, Calendar } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/modern-dental-office-with-happy-patient-and-dentis.jpg')",
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 min-h-screen flex items-center">
        <div className="w-full">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
              Your Smile is Our Priority
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl mb-12 text-gray-100 text-pretty max-w-3xl mx-auto">
              Experience exceptional dental care with state-of-the-art technology and compassionate service in a
              comfortable environment.
            </p>

            {/* CTA Buttons - Enhanced responsive design */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-blue-900 hover:bg-blue-50 flex items-center gap-2 text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4"
              >
                <Phone className="h-5 w-5" />
                (555) 123-SMILE
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-blue-900 flex items-center gap-2 bg-transparent text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4"
              >
                <MapPin className="h-5 w-5" />
                View Location
              </Button>

              <Button
                size="lg"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4"
                asChild
              >
                <Link href="/appointments">
                  <Calendar className="h-5 w-5" />
                  Schedule Appointment
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
