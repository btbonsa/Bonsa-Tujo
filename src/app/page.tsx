import Navbar from "../components/navbar"
import Hero from "../components/hero"
import Education from "../components/education"
import Projects from "../components/projects"
import Testmonial from "../components/testmonial"
import Blog from "../components/blog"
import Contacts from "../components/contact"
import Footer from "../components/footer"
import AnimatedBackground from "../components/animated-background"
import BackToTop from "../components/back-to-top"

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Projects />
      <Education />
      <Testmonial />
      <Blog />
      <Contacts />
      <Footer />
      <BackToTop />
    </div>
  )
}
