"use client"

import { Bot, FlaskConical, Cpu, Wifi, Brain, Glasses, Sun, GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const programs = [
  {
    icon: Bot,
    title: "Robotics Workshops for Schools",
    description: "Hands-on robot building sessions with competitions and challenges. Students design, assemble, and program autonomous machines.",
    gradient: "from-[#2563EB] to-[#1E3A8A]",
  },
  {
    icon: FlaskConical,
    title: "STEM Lab Setup for Institutions",
    description: "Complete design and installation of innovation labs with equipment, curriculum, and training for your institution.",
    gradient: "from-[#7C3AED] to-[#5B21B6]",
  },
  {
    icon: Cpu,
    title: "Advanced Robotics Labs",
    description: "Industry-grade curriculum and hardware for higher education. Prepare students for engineering careers with real-world projects.",
    gradient: "from-[#1E3A8A] to-[#2563EB]",
  },
  {
    icon: Wifi,
    title: "Arduino & IoT Projects",
    description: "Learn to build connected devices with sensors, actuators, and microcontrollers. Real electronics, real programming.",
    gradient: "from-[#2563EB] to-[#7C3AED]",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning Classes",
    description: "Practical ML projects for students — image recognition, data analysis, and smart automation using real datasets.",
    gradient: "from-[#7C3AED] to-[#2563EB]",
  },
  {
    icon: Glasses,
    title: "AR/VR Innovation Labs",
    description: "Immersive learning experiences that bring complex concepts to life. Build virtual worlds and augmented applications.",
    gradient: "from-[#F59E0B] to-[#EA580C]",
  },
  {
    icon: Sun,
    title: "Summer Robotics & Tech Camps",
    description: "Intensive project sprints during holidays. Students complete full builds from concept to working prototype.",
    gradient: "from-[#2563EB] to-[#7C3AED]",
  },
  {
    icon: GraduationCap,
    title: "College Research & Training",
    description: "Industry-grade projects for engineering students. Publication support, internship training, and career preparation.",
    gradient: "from-[#1E3A8A] to-[#7C3AED]",
  },
]

export function Programs() {
  return (
    <section id="programs" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-[#2563EB] text-sm font-medium rounded-full mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A8A] mb-4">
            Programs & Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive STEM education solutions designed for schools and colleges at every level.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-0 bg-gradient-to-br from-gray-50 to-white shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="p-6 relative">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${program.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <program.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#1E3A8A] mb-2 group-hover:text-[#2563EB] transition-colors">
                  {program.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {program.description}
                </p>
              </CardContent>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
