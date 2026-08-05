import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import ProjectGrid from '@/components/sections/ProjectGrid'
import Videos from '@/components/sections/Videos'
import TechStack from '@/components/sections/TechStack'
import Credentials from '@/components/sections/Credentials'
import ContactForm from '@/components/sections/ContactForm'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ProjectGrid
        featuredOnly
        title="Featured Work"
        subtitle="A selection of brands I've grown through intentional strategy and standout content."
      />
      <Videos />
      <TechStack />
      <Credentials />
      <ContactForm />
    </>
  )
}
