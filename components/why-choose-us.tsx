import { Award, Users, Clock, Shield } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Expert Care",
    description: "Board-certified dentists with years of experience and continuing education in the latest techniques.",
  },
  {
    icon: Users,
    title: "Patient-Centered",
    description: "We prioritize your comfort and satisfaction, ensuring a positive experience every visit.",
  },
  {
    icon: Clock,
    title: "Convenient Hours",
    description: "Flexible scheduling including evenings and weekends to fit your busy lifestyle.",
  },
  {
    icon: Shield,
    title: "Advanced Technology",
    description: "State-of-the-art equipment and techniques for precise, comfortable, and efficient treatment.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-stretch">
          <div className="order-2 lg:order-1 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
              Why Choose SmileCare Dental?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 lg:mb-10 text-pretty leading-relaxed">
              We combine cutting-edge technology with compassionate care to deliver exceptional dental experiences. Our
              commitment to excellence ensures you receive the highest quality treatment in a comfortable, welcoming
              environment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 sm:gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <feature.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 sm:mb-2 text-sm sm:text-base">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-pretty">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative order-1 lg:order-2 min-h-[400px] lg:min-h-full">
            <div className="relative overflow-hidden rounded-xl shadow-2xl h-full">
              <img
                src="/modern-dental-equipment-and-clean-dental-office-in.jpg"
                alt="Modern dental office interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
