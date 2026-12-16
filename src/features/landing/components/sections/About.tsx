import Container from '../../../../components/ui/Container'
import { aboutContent } from '../../content/about'

function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="bg-[#191919] py-20 font-sans text-[#F5F1E9] sm:py-28 lg:py-32"
    >
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <span
            aria-hidden="true"
            className="mb-8 block h-1 w-16 rounded-full bg-[#FF5B4D]"
          />
          <h2
            id="about-heading"
            className="max-w-[12ch] font-display text-4xl font-semibold leading-tight tracking-tight text-[#F5F1E9] sm:text-5xl lg:text-6xl"
          >
            {aboutContent.title}
          </h2>
        </div>

        <div className="max-w-2xl self-center">
          <p className="text-lg leading-relaxed text-[#F5F1E9] sm:text-xl">
            {aboutContent.description}
          </p>
          <p className="mt-6 text-base font-medium leading-relaxed text-[#F5F1E9] sm:text-lg">
            {aboutContent.approach}
          </p>
          <p className="mt-8 border-l-2 border-[#D7E879] pl-5 text-lg font-medium leading-relaxed text-[#D7E879] sm:text-xl">
            {aboutContent.highlight}
          </p>
        </div>
      </Container>
    </section>
  )
}

export default About
