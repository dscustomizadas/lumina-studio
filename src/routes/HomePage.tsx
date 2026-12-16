import Header from '../features/landing/components/Header'
import Hero from '../features/landing/components/sections/Hero'
import About from '../features/landing/components/sections/About'
import Services from '../features/landing/components/sections/Services'

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
      </main>
    </>
  )
}

export default HomePage
