import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Clock, Mail, Calendar, MessageCircle } from "lucide-react"

export function ContactSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, #3b82f6 2px, transparent 2px)",
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 text-balance text-foreground">
            Ready to Schedule Your Visit?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Contact us today to book your appointment or learn more about our comprehensive dental services
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
          <Card className="bg-white/80 backdrop-blur-sm border-blue-200 hover:bg-white transition-all duration-300 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg text-blue-900">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                Phone
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base sm:text-lg font-semibold mb-1 text-foreground">(555) 123-SMILE</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Call for appointments</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-blue-200 hover:bg-white transition-all duration-300 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg text-blue-900">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs sm:text-sm mb-1 text-foreground">123 Dental Street</p>
              <p className="text-xs sm:text-sm text-foreground">Smile City, SC 12345</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-blue-200 hover:bg-white transition-all duration-300 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg text-blue-900">
                <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
                Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs sm:text-sm mb-1 text-foreground">Mon-Fri: 8AM-6PM</p>
              <p className="text-xs sm:text-sm mb-1 text-foreground">Sat: 9AM-3PM</p>
              <p className="text-xs sm:text-sm text-foreground">Sun: Closed</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-blue-200 hover:bg-white transition-all duration-300 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg text-blue-900">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                Email
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs sm:text-sm mb-1 text-foreground">info@smilecare.com</p>
              <p className="text-xs sm:text-sm text-muted-foreground">24hr response time</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 lg:p-10 max-w-4xl mx-auto border border-blue-200 shadow-lg">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 text-balance text-foreground">
              Take the First Step Towards Your Perfect Smile
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto text-pretty">
              Choose how you'd like to get started - schedule online, call us directly, or send us a message
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6 justify-center items-center">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2 text-sm sm:text-base px-4 sm:px-6 lg:px-8 py-3 sm:py-4"
              >
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                Schedule Online
              </Button>

              <Button
                size="lg"
                className="w-full sm:w-auto bg-blue-600 border-2 border-blue-600 text-white hover:bg-blue-700 hover:border-blue-700 flex items-center gap-2 text-sm sm:text-base px-4 sm:px-6 lg:px-8 py-3 sm:py-4"
              >
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                Call Now
              </Button>

              <Button
                size="lg"
                className="w-full sm:w-auto bg-blue-600 border-2 border-blue-600 text-white hover:bg-blue-700 hover:border-blue-700 flex items-center gap-2 text-sm sm:text-base px-4 sm:px-6 lg:px-8 py-3 sm:py-4"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                Send Message
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
