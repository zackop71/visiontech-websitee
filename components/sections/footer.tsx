import Image from "next/image"
import { MessageCircle, Instagram, Mail } from "lucide-react"

const quickLinks = [
  { href: "#programs", label: "Programs" },
  { href: "#projects", label: "Projects" },
  { href: "#gallery", label: "Gallery" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_6437.PNG-orUrCkEYbZCAJeJbFiFxIAzlKtbrSS.png"
              alt="VisionTech Innovations Logo"
              width={180}
              height={50}
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-blue-200/60 text-sm leading-relaxed max-w-md">
              Empowering the next generation of innovators through hands-on robotics 
              and AI education. We work with schools and colleges across India to bring 
              real engineering into classrooms.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-blue-200/60 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/919174665446"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-200/60 hover:text-white transition-colors text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                +91 91746 65446
              </a>
              <a
                href="mailto:visiontech.stem@gmail.com"
                className="flex items-center gap-2 text-blue-200/60 hover:text-white transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                visiontech.stem@gmail.com
              </a>
              <a
                href="https://instagram.com/visiontech_stem"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-200/60 hover:text-white transition-colors text-sm"
              >
                <Instagram className="h-4 w-4" />
                @visiontech_stem
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-blue-200/40 text-sm">
            © 2026 VisionTech Innovations. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/919174665446"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href="https://instagram.com/visiontech_stem"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="mailto:visiontech.stem@gmail.com"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2563EB] transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
