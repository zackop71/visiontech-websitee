import { Search, Settings, Rocket } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Demo & Lab Survey",
    description: "We visit your institution, understand your needs, and demonstrate our programs to stakeholders.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Curriculum & Setup",
    description: "Custom curriculum design, equipment procurement, and lab setup tailored to your requirements.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Training & Projects",
    description: "Hands-on training for students and teachers, culminating in real project demonstrations.",
  },
]

export function Process() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-blue-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-[#2563EB] text-sm font-medium rounded-full mb-4">
            How It Works
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A8A] mb-4">
            Our Simple Process
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From first contact to successful implementation — we make it easy for institutions.
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#F59E0B]" />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center group">
                {/* Step number */}
                <div className="relative z-10 w-20 h-20 mx-auto mb-6 rounded-2xl bg-white shadow-xl border border-gray-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
                    <step.icon className="h-7 w-7 text-white" />
                  </div>
                </div>

                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-500 text-xs font-bold rounded-full mb-3">
                  STEP {step.number}
                </span>

                <h3 className="font-serif text-xl font-semibold text-[#1E3A8A] mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
