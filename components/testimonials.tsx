import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    text: "The best dental experience I've ever had! The staff is incredibly friendly and professional. Dr. Smith made me feel completely at ease during my procedure.",
    rating: 5,
    location: "Downtown Patient",
  },
  {
    name: "Michael Chen",
    text: "I was terrified of dentists, but SmileCare changed everything. They're gentle, patient, and truly care about your comfort. Highly recommend!",
    rating: 5,
    location: "Midtown Patient",
  },
  {
    name: "Emily Rodriguez",
    text: "Amazing results with my Invisalign treatment! The team guided me through every step and my smile looks incredible. Thank you SmileCare!",
    rating: 5,
    location: "Westside Patient",
  },
]

export function Testimonials() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            What Our Patients Say
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Don't just take our word for it - hear from our satisfied patients who trust us with their smiles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-white hover:shadow-xl transition-all duration-300 border-0 shadow-md relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 opacity-10">
                <Quote className="h-8 w-8 text-blue-600" />
              </div>
              <CardContent className="p-4 sm:p-6">
                <div className="flex mb-3 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 italic leading-relaxed text-pretty">
                  "{testimonial.text}"
                </blockquote>
                <div className="border-t pt-3 sm:pt-4">
                  <p className="font-semibold text-foreground text-sm sm:text-base">{testimonial.name}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12 lg:mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 max-w-2xl mx-auto">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground mb-3 sm:mb-4">
              Join Our Happy Patients
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              Experience the same exceptional care that our patients rave about
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors text-sm sm:text-base cursor-pointer">
                Schedule Consultation
              </button>
              <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors text-sm sm:text-base cursor-pointer">
                Read More Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
