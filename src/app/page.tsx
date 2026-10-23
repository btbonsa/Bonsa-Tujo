import Navbar from "../components/navbar"
import About from "../components/about"
import Education from "../components/education"
import Projects from "../components/projects"
import Testmonial from "../components/testmonial"
import Blog from "../components/blog"
import Contacts from "../components/contact"
import Footer from "../components/footer"

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
    
      <About />
      <Education />
      <Projects />
      <Testmonial />
      <Blog />
      <Contacts />
      <Footer />
    </div>
  )
}
