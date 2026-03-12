"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.22%20PM-Svg1PkmCixSwma4IGjJ5DZn0AAkdFA.jpeg",
    caption: "Robotics Workshop - Class 6",
    alt: "Classroom robotics workshop with students",
    size: "large",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.21%20PM-KPgkyrMSVIXacggmD9EzJaXJSo0UrP.jpeg",
    caption: "Live training session",
    alt: "Instructor conducting training session",
    size: "medium",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.20%20PM%20%281%29-RrVUed96q1JVoyG9gfPKIOwO4tX73g.jpeg",
    caption: "Hands-on robot assembly",
    alt: "Close-up of robot building",
    size: "medium",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.28%20PM-9nURWTlXTJRJYZ5mFu10a9Aw62dQ0E.jpeg",
    caption: "Creative robotics project",
    alt: "Student with robot project",
    size: "small",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.20%20PM-6ujwbqR9pNFHww7yge9CAIzNMEd1Bs.jpeg",
    caption: "Electronics fundamentals",
    alt: "Students learning electronics",
    size: "small",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-12%20at%207.24.26%20PM-YXfStUzVnbmBo2ls1XRoaCTg1elyCm.jpeg",
    caption: "IoT project demonstration",
    alt: "Student with IoT project",
    size: "small",
  },
]

export function Gallery() {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string
    caption: string
    alt: string
  } | null>(null)

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-[#F59E0B] text-sm font-medium rounded-full mb-4">
            Gallery
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A8A] mb-4">
            Training in Action
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Moments from our workshops and training programs across schools and colleges.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setLightboxImage(image)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                image.size === "large"
                  ? "col-span-2 row-span-2"
                  : image.size === "medium"
                  ? "col-span-1 row-span-2"
                  : "col-span-1 row-span-1"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">{image.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            aria-label="Close lightbox"
          >
            <X className="h-8 w-8" />
          </button>
          <div className="relative max-w-5xl max-h-[90vh] w-full">
            <Image
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              width={1200}
              height={800}
              className="object-contain w-full h-full max-h-[80vh]"
            />
            <p className="text-white text-center mt-4 text-lg">{lightboxImage.caption}</p>
          </div>
        </div>
      )}
    </section>
  )
}
