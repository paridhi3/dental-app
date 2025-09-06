import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Sparkles, Wrench, Clock, Heart, Smile } from "lucide-react"

const services = [
  {
    icon: Shield,
    title: "Preventative Care",
    description: "Regular cleanings, exams, and preventive treatments to keep your smile healthy and bright.",
    color: "text-blue-600",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, whitening, and aesthetic treatments for confidence.",
    color: "text-blue-500",
  },
  {
    icon: Wrench,
    title: "Restorative Services",
    description: "Crowns, bridges, and fillings to restore function and beauty to damaged teeth.",
    color: "text-blue-700",
  },
  {
    icon: Clock,
    title: "Emergency Care",
    description: "Immediate dental care when you need it most, with same-day appointments available.",
    color: "text-red-500",
  },
  {
    icon: Heart,
    title: "Periodontal Care",
    description: "Specialized gum disease treatment and maintenance for optimal oral health.",
    color: "text-green-600",
  },
  {
    icon: Smile,
    title: "Invisalign",
    description: "Straighten your teeth discreetly with clear aligners for a perfect smile.",
    color: "text-purple-600",
  },
]

export function ServicesOverview() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            Comprehensive Dental Services
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            From routine cleanings to advanced procedures, we offer a full range of dental services to meet all your
            oral health needs in one convenient location.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-md"
            >
              <CardHeader className="pb-4">
                <service.icon className={`h-10 w-10 sm:h-12 sm:w-12 ${service.color} mb-3 sm:mb-4`} />
                <CardTitle className="text-lg sm:text-xl text-balance">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm sm:text-base leading-relaxed text-pretty">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
