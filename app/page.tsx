import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Programs } from "@/components/sections/programs"
import { Projects } from "@/components/sections/projects"
import { Gallery } from "@/components/sections/gallery"
import { WhyChooseUs } from "@/components/sections/why-choose-us"
import { Process } from "@/components/sections/process"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Programs />
      <Projects />
      <Gallery />
      <WhyChooseUs />
      <Process />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
