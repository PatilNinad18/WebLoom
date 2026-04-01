import Hero from '../components/Hero'
import Services from '../components/Services'
import Projects from '../components/Projects'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
    </>
  )
}
