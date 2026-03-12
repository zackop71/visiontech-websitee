import { Wrench, Target, Microscope, TrendingUp, Quote } from "lucide-react"

const features = [
  {
    icon: Wrench,
    title: "Real Engineering",
    description: "Students build with loose components, soldering, wiring, and debugging — not only plug-and-play kits.",
  },
  {
    icon: Target,
    title: "Project-First Learning",
    description: "Curriculum centered on designing, testing, and iterating. Students learn by building real solutions.",
  },
  {
    icon: Microscope,
    title: "Industry Exposure",
    description: "Work with real sensors, controllers, and simple ML models used in actual industry applications.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Programs",
    description: "From workshop kits to full innovation labs to research tracks — we grow with your institution.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-gradient-to-br from-[#0a1628] via-[#1E3A8A] to-[#0f2847] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-blue-200 text-sm font-medium rounded-full mb-4 backdrop-blur-sm">
            Why VisionTech
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Schools & Colleges Choose Us
          </h2>
          <p className="text-blue-100/70 max-w-2xl mx-auto text-lg">
            We bring real engineering education to classrooms with hands-on, practical learning experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-blue-100/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial placeholder */}
        <div className="max-w-3xl mx-auto">
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <Quote className="h-10 w-10 text-[#7C3AED] mb-4" />
            <p className="text-white/80 text-lg italic leading-relaxed mb-6">
              &ldquo;VisionTech transformed our science lab into a hub of innovation. Students now build actual 
              robots and IoT devices, and their problem-solving skills have improved dramatically.&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center text-white font-semibold">
                SK
              </div>
              <div>
                <p className="text-white font-medium">School Principal</p>
                <p className="text-blue-200/60 text-sm">Partner School, Jabalpur</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
