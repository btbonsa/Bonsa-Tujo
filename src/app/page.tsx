import Navbar from "../components/navbar"
import Hero from "../components/hero"
import HeroVideoBackground from "../components/hero-video-background"
import About from "../components/about"
import Projects from "../components/projects"
import Testmonial from "../components/testmonial"
import Blog from "../components/blog"
import Contacts from "../components/contact"
import Footer from "../components/footer"

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-foreground">
      <Navbar />
      <main id="home" className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#f5f3fa] px-5 pb-12 pt-24 sm:px-8 sm:pt-28 lg:min-h-screen">
        <HeroVideoBackground />
        <div aria-hidden="true" className="hero-video-overlay" />
        <div aria-hidden="true" className="hero-light hero-light--lavender" />
        <div aria-hidden="true" className="hero-light hero-light--warm" />
        <div aria-hidden="true" className="hero-light hero-light--pearl" />
        <div aria-hidden="true" className="hero-sparkles">
          <span className="hero-sparkle hero-sparkle--one" />
          <span className="hero-sparkle hero-sparkle--two" />
          <span className="hero-sparkle hero-sparkle--three" />
          <span className="hero-sparkle hero-sparkle--four" />
        </div>
        <Hero />
      </main>
      <About />
      <Projects />
      <Testmonial />
      <Blog />
      <Contacts />
      <Footer />
    </div>
  )
}
