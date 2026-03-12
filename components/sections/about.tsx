import { Cpu, Lightbulb, Users } from "lucide-react"

export function About() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-6">
            Empowering the Next Generation of Innovators
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-12 text-pretty">
            VisionTech Innovations brings engineering thinking to schools and colleges through 
            hands-on projects using real electronic components. We believe true learning happens 
            when students build, debug, and iterate — not just follow instructions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-8">
          <div className="group text-center p-6 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Cpu className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#1E3A8A] mb-2">Real Components</h3>
            <p className="text-gray-600 text-sm">Build with actual sensors, microcontrollers, and circuits — not toy kits.</p>
          </div>

          <div className="group text-center p-6 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#7C3AED] to-[#F59E0B] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Lightbulb className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#1E3A8A] mb-2">Project-First Learning</h3>
            <p className="text-gray-600 text-sm">Design, build, test, and iterate — the real engineering process.</p>
          </div>

          <div className="group text-center p-6 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#F59E0B] to-[#2563EB] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Users className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#1E3A8A] mb-2">Schools & Colleges</h3>
            <p className="text-gray-600 text-sm">Scalable programs from classroom workshops to full research labs.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
