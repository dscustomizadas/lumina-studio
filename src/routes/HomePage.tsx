import Header from '../features/landing/components/Header'
import Hero from '../features/landing/components/sections/Hero'
import About from '../features/landing/components/sections/About'
import Services from '../features/landing/components/sections/Services'
import Portfolio from '../features/landing/components/sections/Portfolio'
import Testimonials from '../features/landing/components/sections/Testimonials'
import Contact from '../features/landing/components/sections/Contact'

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
    </>
  )
}

export default HomePage
