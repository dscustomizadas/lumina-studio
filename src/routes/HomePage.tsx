import Header from '../features/landing/components/Header'
import Hero from '../features/landing/components/sections/Hero'
import About from '../features/landing/components/sections/About'
import Services from '../features/landing/components/sections/Services'
import Portfolio from '../features/landing/components/sections/Portfolio'
import Testimonials from '../features/landing/components/sections/Testimonials'
import Contact from '../features/landing/components/sections/Contact'
import ScrollReveal from '../features/landing/components/ScrollReveal'

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <ScrollReveal>
          <Hero />
        </ScrollReveal>
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Services />
        </ScrollReveal>
        <ScrollReveal>
          <Portfolio />
        </ScrollReveal>
        <ScrollReveal>
          <Testimonials />
        </ScrollReveal>
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
    </>
  )
}

export default HomePage
