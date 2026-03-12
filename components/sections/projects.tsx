"use client"

import Image from "next/image"
import { Play } from "lucide-react"

const videos = [
  {
    id: "YeL-wt35Ic4",
    title: "Robotics Workshop Highlights",
  },
  {
    id: "3Hx5r4HROW8",
    title: "Student Projects Showcase",
  },
]

const projectImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.20%20PM%20%281%29-RrVUed96q1JVoyG9gfPKIOwO4tX73g.jpeg",
    caption: "Building autonomous buggy from scratch",
    alt: "Instructor helping student build a wheeled robot",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.28%20PM-9nURWTlXTJRJYZ5mFu10a9Aw62dQ0E.jpeg",
    caption: "Student with ultrasonic sensor robot",
    alt: "Student presenting a yellow robot with sensors",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.20%20PM-6ujwbqR9pNFHww7yge9CAIzNMEd1Bs.jpeg",
    caption: "Hands-on electronics with multimeters",
    alt: "Students working with electronics and multimeter",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.26%20PM-YXfStUzVnbmBo2ls1XRoaCTg1elyCm.jpeg",
    caption: "Arduino relay control project",
    alt: "Student with Arduino relay and light bulb project",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-purple-100 text-[#7C3AED] text-sm font-medium rounded-full mb-4">
            Our Work
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A8A] mb-4">
            Projects & Workshops
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            See our students in action — building real projects with real components.
          </p>
        </div>

        {/* Video Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {videos.map((video) => (
            <a
              key={video.id}
              href={`https://youtube.com/shorts/${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[9/16] md:aspect-video rounded-2xl overflow-hidden bg-gray-900 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <Image
                src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                alt={video.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-white transition-all duration-300 shadow-xl">
                  <Play className="h-8 w-8 md:h-10 md:w-10 text-[#2563EB] ml-1" fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-semibold text-lg">{video.title}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Project Images */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
